import ts from "typescript";
import { SyncError } from "./types";

export type RawHelpBody =
  | { type: "text"; text: string }
  | { type: "steps"; lead: string; steps: string[]; ordered: boolean };
export type RawHelpGroup = { id: string; title: string; sections: { id: string; title: string; body: RawHelpBody }[] };
export type RawRelease = { version: string; date: string };
export type RawEntry = { version: number; release: string; message: string };

class Reader {
  // Module-level `const NAME = msg\`...\`` declarations, so a shared message can be referenced by name.
  private consts = new Map<string, ts.Expression>();

  constructor(private file: string) {}

  collectConsts(source: ts.SourceFile): void {
    for (const stmt of source.statements) {
      if (!ts.isVariableStatement(stmt)) continue;
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && decl.initializer) this.consts.set(decl.name.text, decl.initializer);
      }
    }
  }

  fail(what: string, node?: ts.Node): never {
    const where = node ? ` (near "${node.getText().slice(0, 60)}")` : "";
    throw new SyncError(`${this.file}: ${what}${where}`);
  }

  exported(source: ts.SourceFile, name: string): ts.ArrayLiteralExpression {
    for (const stmt of source.statements) {
      if (!ts.isVariableStatement(stmt)) continue;
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && decl.name.text === name && decl.initializer) {
          let init: ts.Expression = decl.initializer;
          while (ts.isAsExpression(init) || ts.isSatisfiesExpression(init)) init = init.expression;
          if (!ts.isArrayLiteralExpression(init)) this.fail(`export ${name} is not an array literal`, init);
          return init;
        }
      }
    }
    return this.fail(`export ${name} not found`);
  }

  objects(arr: ts.ArrayLiteralExpression, what: string): ts.ObjectLiteralExpression[] {
    return arr.elements.flatMap((el) => {
      if (ts.isObjectLiteralExpression(el)) return [el];
      // `...(FLAG ? [...] : [])`: items held back behind a feature flag in the app. The flag is false while they
      // are held back, and the site never shows an item before the app does, so they are left out.
      if (ts.isSpreadElement(el) && this.isFlaggedItems(el.expression)) return [];
      return this.fail(`${what} item is not an object`, el);
    });
  }

  private isFlaggedItems(node: ts.Expression): boolean {
    while (ts.isParenthesizedExpression(node)) node = node.expression;
    return (
      ts.isConditionalExpression(node) &&
      ts.isIdentifier(node.condition) &&
      ts.isArrayLiteralExpression(node.whenTrue) &&
      ts.isArrayLiteralExpression(node.whenFalse) &&
      node.whenFalse.elements.length === 0
    );
  }

  prop(obj: ts.ObjectLiteralExpression, name: string): ts.Expression | undefined {
    for (const p of obj.properties) {
      if (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === name) return p.initializer;
    }
    return undefined;
  }

  required(obj: ts.ObjectLiteralExpression, name: string): ts.Expression {
    return this.prop(obj, name) ?? this.fail(`missing property "${name}"`, obj);
  }

  string(obj: ts.ObjectLiteralExpression, name: string): string {
    const v = this.required(obj, name);
    return ts.isStringLiteral(v) || ts.isNoSubstitutionTemplateLiteral(v) ? v.text : this.fail(`"${name}" is not a string`, v);
  }

  number(obj: ts.ObjectLiteralExpression, name: string): number {
    const v = this.required(obj, name);
    return ts.isNumericLiteral(v) ? Number(v.text) : this.fail(`"${name}" is not a number`, v);
  }

  msg(node: ts.Expression, what: string): string {
    if (ts.isIdentifier(node) && this.consts.has(node.text)) node = this.consts.get(node.text)!;
    if (!ts.isTaggedTemplateExpression(node) || !ts.isIdentifier(node.tag) || node.tag.text !== "msg") {
      return this.fail(`${what} is not a msg\`\` template`, node);
    }
    if (!ts.isNoSubstitutionTemplateLiteral(node.template)) return this.fail(`${what} has an interpolation`, node);
    return node.template.text;
  }

  array(node: ts.Expression, what: string): ts.ArrayLiteralExpression {
    return ts.isArrayLiteralExpression(node) ? node : this.fail(`${what} is not an array`, node);
  }
}

const parse = (source: string, file: string) => ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);

export function extractHelp(source: string, file: string): RawHelpGroup[] {
  const r = new Reader(file);
  const sf = parse(source, file);
  r.collectConsts(sf);
  return r.objects(r.exported(sf, "HELP_DATA"), "HELP_DATA").map((g) => ({
    id: r.string(g, "id"),
    title: r.msg(r.required(g, "group"), "group"),
    sections: r.objects(r.array(r.required(g, "sections"), "sections"), "section").map((s) => {
      const bodyNode = r.required(s, "body");
      let body: RawHelpBody;
      if (ts.isObjectLiteralExpression(bodyNode)) {
        const ordered = r.prop(bodyNode, "ordered");
        if (ordered && ordered.kind !== ts.SyntaxKind.TrueKeyword && ordered.kind !== ts.SyntaxKind.FalseKeyword) {
          r.fail(`"ordered" is not a boolean literal`, ordered);
        }
        body = {
          type: "steps",
          lead: r.msg(r.required(bodyNode, "lead"), "lead"),
          steps: r.array(r.required(bodyNode, "steps"), "steps").elements.map((e) => r.msg(e, "step")),
          ordered: ordered ? ordered.kind === ts.SyntaxKind.TrueKeyword : true,
        };
      } else {
        body = { type: "text", text: r.msg(bodyNode, "body") };
      }
      return { id: r.string(s, "id"), title: r.msg(r.required(s, "title"), "title"), body };
    }),
  }));
}

export function extractWhatsNew(source: string, file: string): { releases: RawRelease[]; entries: RawEntry[] } {
  const r = new Reader(file);
  const sf = parse(source, file);
  const releases = r.objects(r.exported(sf, "RELEASES"), "RELEASES").map((o) => ({
    version: r.string(o, "version"),
    date: r.string(o, "date"),
  }));
  const entries = r.objects(r.exported(sf, "WHATS_NEW_ENTRIES"), "WHATS_NEW_ENTRIES").map((o) => ({
    version: r.number(o, "version"),
    release: r.string(o, "release"),
    message: r.msg(r.required(o, "message"), "message"),
  }));
  return { releases, entries };
}

export type RawPlanMeta = { level: string; goal: string; equipment: string; daysPerWeek: number; sessionMinutes: number };

/** `PREMADE_PLAN_META` in constants/premadePlanMeta.ts: the facts per premade plan, keyed by `app_plan_id`. */
export function extractPlanMeta(source: string, file: string): Map<number, RawPlanMeta> {
  const r = new Reader(file);
  const sf = parse(source, file);
  const out = new Map<number, RawPlanMeta>();
  for (const stmt of sf.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== "PREMADE_PLAN_META" || !decl.initializer) continue;
      const init = decl.initializer;
      if (!ts.isObjectLiteralExpression(init)) return r.fail("PREMADE_PLAN_META is not an object literal", init);
      for (const p of init.properties) {
        if (!ts.isPropertyAssignment(p) || !ts.isNumericLiteral(p.name) || !ts.isObjectLiteralExpression(p.initializer)) {
          return r.fail("PREMADE_PLAN_META entry is not `<id>: { ... }`", p);
        }
        const o = p.initializer;
        out.set(Number(p.name.text), {
          level: r.string(o, "level"),
          goal: r.string(o, "goal"),
          equipment: r.string(o, "equipment"),
          daysPerWeek: r.number(o, "daysPerWeek"),
          sessionMinutes: r.number(o, "sessionMinutes"),
        });
      }
    }
  }
  if (out.size === 0) r.fail("PREMADE_PLAN_META not found");
  return out;
}

/**
 * A `Record<string, MessageDescriptor>` export of `msg` templates in constants/premadeNames.ts: the stored English
 * name (the key) to the message the app translates. Workout names have a spaced en dash in the key and a comma in
 * the message.
 */
export function extractNameMessages(source: string, file: string, exportName: string): Map<string, string> {
  const r = new Reader(file);
  const sf = parse(source, file);
  const out = new Map<string, string>();
  for (const stmt of sf.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== exportName || !decl.initializer) continue;
      const init = decl.initializer;
      if (!ts.isObjectLiteralExpression(init)) return r.fail(`${exportName} is not an object literal`, init);
      for (const p of init.properties) {
        if (!ts.isPropertyAssignment(p) || !(ts.isStringLiteral(p.name) || ts.isIdentifier(p.name))) {
          return r.fail(`${exportName} entry is not \`"name": msg\`\``, p);
        }
        out.set(p.name.text, r.msg(p.initializer, `${exportName} message`));
      }
      return out;
    }
  }
  return r.fail(`export ${exportName} not found`);
}

/** The plan files `utils/loadPremadePlans.ts` bundles: every `require("@/assets/data/<file>.json")`, in order. */
export function extractPremadePlanFiles(source: string): string[] {
  const files = [...source.matchAll(/require\(\s*["']@\/assets\/data\/([\w-]+\.json)["']\s*\)/g)].map((m) => m[1]!);
  return [...new Set(files)];
}
