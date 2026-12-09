import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import {
  extractHelp,
  extractNameMessages,
  extractPlanMeta,
  extractPremadePlanFiles,
  extractWhatsNew,
  type RawHelpBody,
} from "./extract";
import { parsePo } from "./po";
import {
  LOCALES,
  SyncError,
  type ChangelogJson,
  type HelpBody,
  type HelpJson,
  type Locale,
  type Localized,
  type PlanExercise,
  type PlanEquipment,
  type PlanGoal,
  type PlanLevel,
  type PlanRecord,
  type PlansJson,
} from "./types";

const require = createRequire(import.meta.url);

function read(path: string): string {
  if (!existsSync(path)) throw new SyncError(`File not found: ${path}`);
  return readFileSync(path, "utf8");
}

export function buildContent(
  appDir: string,
  existingSlugs: ReadonlyMap<number, string> = new Map()
): {
  help: HelpJson;
  changelog: ChangelogJson;
  plans: PlansJson;
  germanNameMisses: number[];
  missing: Record<Locale, number>;
} {
  if (!existsSync(appDir))
    throw new SyncError(`App repo not found at ${appDir} (set --app-dir or MUSCLEQUEST_APP_DIR)`);

  const catalogs = Object.fromEntries(
    LOCALES.map((l) => [l, parsePo(read(join(appDir, "locales", l, "messages.po")))])
  ) as Record<Locale, Map<string, string>>;
  const missing = Object.fromEntries(LOCALES.map((l) => [l, 0])) as Record<Locale, number>;

  const localize = (source: string): Localized =>
    Object.fromEntries(
      LOCALES.map((l) => {
        if (l === "en") return [l, source];
        const tr = catalogs[l].get(source);
        if (!tr) missing[l]++;
        return [l, tr || source];
      })
    ) as Localized;

  const helpFile = join(appDir, "constants", "HelpData.ts");
  const help: HelpJson = {
    groups: extractHelp(read(helpFile), "constants/HelpData.ts").map((g) => ({
      // Groups and topics share one anchor namespace on the help page. A group whose only topic has its id
      // (the app's "blocks") gives the plain anchor to the topic, so /help/#blocks opens the topic itself.
      id: g.sections.some((s) => s.id === g.id) ? `${g.id}-group` : g.id,
      title: localize(g.title),
      sections: g.sections.map((s) => ({ id: s.id, title: localize(s.title), body: localizeBody(s.body, localize) })),
    })),
  };

  const wnFile = join(appDir, "constants", "WhatsNew.ts");
  const { releases, entries } = extractWhatsNew(read(wnFile), "constants/WhatsNew.ts");
  const known = new Set(releases.map((r) => r.version));
  for (const e of entries) {
    if (!known.has(e.release))
      throw new SyncError(`constants/WhatsNew.ts: entry ${e.version} has unknown release "${e.release}"`);
  }
  const changelog: ChangelogJson = {
    releases: [...releases]
      .reverse()
      .map((r) => ({
        version: r.version,
        date: r.date,
        entries: entries
          .filter((e) => e.release === r.version)
          .sort((a, b) => b.version - a.version)
          .map((e) => ({ version: e.version, message: localize(e.message) })),
      }))
      .filter((r) => r.entries.length > 0),
  };

  const { plans, germanNameMisses } = buildPlans(appDir, localize, existingSlugs);

  return { help, changelog, plans, germanNameMisses, missing };
}

const LEVELS: PlanLevel[] = ["beginner", "intermediate", "advanced"];
const GOALS: PlanGoal[] = ["strength", "muscle", "general"];
const EQUIPMENT: PlanEquipment[] = ["none", "dumbbells", "gym"];

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type RawSet = { repsMin: number; repsMax: number; restMinutes?: number; restSeconds?: number; isWarmup?: boolean };
type RawPlan = {
  app_plan_id: number;
  name: string;
  workouts: {
    name: string;
    is_deleted?: boolean;
    exercises: { exercise_id: number; exercise_name: string; sets: RawSet[]; is_deleted?: boolean }[];
  }[];
};

// The exercise library the app copies from (APP_DATA_DB in utils/db/appDataFile.ts). The app shows the library's name for
// an exercise id, not the plan file's `exercise_name`, which can be older, so the pages use the library's.
function readLibraryNames(appDir: string): {
  names: Map<number, string>;
  german: Map<number, string>;
  animations: Map<number, string>;
} {
  const fileName = /APP_DATA_DB\s*=\s*"([\w.-]+\.db)"/.exec(read(join(appDir, "utils", "db", "appDataFile.ts")))?.[1];
  if (!fileName) throw new SyncError("utils/db/appDataFile.ts: APP_DATA_DB not found");
  const path = join(appDir, "assets", "db", fileName);
  if (!existsSync(path))
    throw new SyncError(`File not found: ${path} (the exercise library, needed for exercise names)`);
  const { DatabaseSync } = require("node:sqlite") as typeof import("node:sqlite");
  const db = new DatabaseSync(path, { readOnly: true });
  try {
    const rows = db.prepare("SELECT exercise_id, name, animated_url FROM exercises").all() as {
      exercise_id: number;
      name: string;
      animated_url: string | null;
    }[];
    const de = db.prepare("SELECT exercise_id, name FROM exercise_translations WHERE locale = 'de'").all() as {
      exercise_id: number;
      name: string;
    }[];
    return {
      names: new Map(rows.map((r) => [r.exercise_id, r.name])),
      german: new Map(de.map((r) => [r.exercise_id, r.name])),
      // The app's demo animation path, served from the media bucket (constants/media.ts animationUrl).
      animations: new Map(
        rows.filter((r) => r.animated_url?.startsWith("/")).map((r) => [r.exercise_id, r.animated_url!])
      ),
    };
  } finally {
    db.close();
  }
}

function planExercise(
  plan: string,
  e: RawPlan["workouts"][number]["exercises"][number],
  libraryName: string | undefined,
  germanName: string | undefined,
  animation: string | undefined,
  misses: number[]
): PlanExercise {
  if (!Array.isArray(e.sets)) throw new SyncError(`${plan}: exercise ${e.exercise_id} has no sets array`);
  if (!libraryName)
    throw new SyncError(`${plan}: exercise ${e.exercise_id} "${e.exercise_name}" is not in the exercise library`);
  const where = `${plan}, ${libraryName}`;
  if (!germanName) misses.push(e.exercise_id);
  const working = e.sets.filter((s) => !s.isWarmup);
  if (working.length === 0) throw new SyncError(`${where}: no working sets`);
  const mins = working.map((s) => s.repsMin);
  const maxs = working.map((s) => s.repsMax);
  if (![...mins, ...maxs].every((n) => Number.isInteger(n) && n > 0))
    throw new SyncError(`${where}: reps are not positive whole numbers`);
  const lo = Math.min(...mins);
  const hi = Math.max(...maxs);
  // The rest that most working sets use; on a tie the first one met.
  const counts = new Map<number, number>();
  for (const s of working) {
    const rest = (s.restMinutes ?? 0) * 60 + (s.restSeconds ?? 0);
    counts.set(rest, (counts.get(rest) ?? 0) + 1);
  }
  const restSeconds = [...counts.entries()].reduce((best, c) => (c[1] > best[1] ? c : best))[0];
  return {
    name: { en: libraryName, de: germanName || libraryName },
    warmupSets: e.sets.length - working.length,
    workingSets: working.length,
    reps: lo === hi ? String(lo) : `${lo}\u2013${hi}`,
    restSeconds,
    ...(animation ? { animation } : {}),
  };
}

// German exercise names come from the library file's exercise_translations (utils/db/exerciseNames.ts); an exercise
// without a row keeps its English name and its id is returned in germanNameMisses.
// The premade plans the app offers: the files utils/loadPremadePlans.ts bundles, with the facts of
// constants/premadePlanMeta.ts and the names of constants/premadeNames.ts (English and German through the catalogue).
// Ordered as the app's Premade plans screen does: level, then days a week, then app id.
function buildPlans(
  appDir: string,
  localize: (source: string) => Localized,
  existingSlugs: ReadonlyMap<number, string>
): { plans: PlansJson; germanNameMisses: number[] } {
  const loader = read(join(appDir, "utils", "loadPremadePlans.ts"));
  const meta = extractPlanMeta(read(join(appDir, "constants", "premadePlanMeta.ts")), "constants/premadePlanMeta.ts");
  const namesSource = read(join(appDir, "constants", "premadeNames.ts"));
  const planNames = extractNameMessages(namesSource, "constants/premadeNames.ts", "premadePlanNames");
  const workoutNames = extractNameMessages(namesSource, "constants/premadeNames.ts", "premadeWorkoutNames");
  const both = (message: string) => {
    const l = localize(message);
    return { en: l.en, de: l.de };
  };

  const library = readLibraryNames(appDir);
  const misses: number[] = [];
  const files = extractPremadePlanFiles(loader);
  if (files.length === 0) throw new SyncError("utils/loadPremadePlans.ts: no plan files found");
  const plans: PlanRecord[] = [];
  for (const file of files) {
    let raw: RawPlan[];
    try {
      raw = JSON.parse(read(join(appDir, "assets", "data", file))) as RawPlan[];
    } catch (err) {
      if (err instanceof SyncError) throw err;
      throw new SyncError(`assets/data/${file}: not valid JSON`);
    }
    for (const p of raw) {
      const m = meta.get(p.app_plan_id);
      if (!m)
        throw new SyncError(`${file}: plan ${p.app_plan_id} "${p.name}" has no entry in constants/premadePlanMeta.ts`);
      if (
        !LEVELS.includes(m.level as PlanLevel) ||
        !GOALS.includes(m.goal as PlanGoal) ||
        !EQUIPMENT.includes(m.equipment as PlanEquipment)
      ) {
        throw new SyncError(
          `constants/premadePlanMeta.ts: plan ${p.app_plan_id} has an unknown level, goal or equipment`
        );
      }
      const planName = planNames.get(p.name);
      if (!planName) throw new SyncError(`${file}: plan name "${p.name}" is not in premadePlanNames`);
      if (!Array.isArray(p.workouts)) throw new SyncError(`${file}: plan "${p.name}" has no workouts array`);
      for (const w of p.workouts) {
        if (!Array.isArray(w.exercises))
          throw new SyncError(`${file}: workout "${w.name}" in "${p.name}" has no exercises array`);
      }
      const workouts = p.workouts
        .filter((w) => !w.is_deleted)
        .map((w) => {
          const wn = workoutNames.get(w.name);
          if (!wn) throw new SyncError(`${file}: workout name "${w.name}" is not in premadeWorkoutNames`);
          return {
            name: both(wn),
            exercises: w.exercises
              .filter((e) => !e.is_deleted)
              .map((e) =>
                planExercise(
                  p.name,
                  e,
                  library.names.get(e.exercise_id),
                  library.german.get(e.exercise_id),
                  library.animations.get(e.exercise_id),
                  misses
                )
              ),
          };
        });
      plans.push({
        appPlanId: p.app_plan_id,
        // A plan already on the site keeps its slug, so renaming it in the app never moves its URL.
        slug: existingSlugs.get(p.app_plan_id) ?? slugify(p.name),
        name: both(planName),
        level: m.level as PlanLevel,
        goal: m.goal as PlanGoal,
        equipment: m.equipment as PlanEquipment,
        daysPerWeek: m.daysPerWeek,
        sessionMinutes: m.sessionMinutes,
        workouts,
      });
    }
  }
  const slugs = new Set<string>();
  for (const p of plans) {
    if (slugs.has(p.slug)) throw new SyncError(`two premade plans share the slug "${p.slug}"`);
    slugs.add(p.slug);
  }
  plans.sort(
    (a, b) =>
      LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.daysPerWeek - b.daysPerWeek || a.appPlanId - b.appPlanId
  );
  return { plans: { plans }, germanNameMisses: [...new Set(misses)] };
}

function localizeBody(body: RawHelpBody, localize: (s: string) => Localized): HelpBody {
  return body.type === "text"
    ? { type: "text", text: localize(body.text) }
    : { type: "steps", lead: localize(body.lead), steps: body.steps.map(localize), ordered: body.ordered };
}

function writeAtomic(path: string, data: unknown) {
  const tmp = `${path}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  renameSync(tmp, path);
}

export function writeContent(outDir: string, content: { help: HelpJson; changelog: ChangelogJson; plans: PlansJson }) {
  writeAtomic(join(outDir, "help.json"), content.help);
  writeAtomic(join(outDir, "changelog.json"), content.changelog);
  writeAtomic(join(outDir, "plans.json"), content.plans);
}
