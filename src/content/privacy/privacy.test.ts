import { describe, expect, test } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { privacy as en } from "./en";
import { privacy as de } from "./de";
import type { PrivacyBlock, PrivacyContent } from "./types";

/** Anchors other pages, the app, the coach app or old links use. Each must exist in both languages. */
const REQUIRED_ANCHORS = ["coaching", "coach-access", "trainers", "rights", "contact"];
/** Section anchors of the policy before the 2026-12 rewrite, kept as aliases or headings. */
const LEGACY_ANCHORS = ["information", "use", "sharing", "security", "retention", "third-parties", "transfer", "website", "changes", "contact-us"];

const shape = (b: PrivacyBlock) =>
  b.kind === "ul" ? `ul:${b.items.length}` : b.kind === "table" ? `table:${b.head.length}x${b.rows.map((r) => r.length).join(",")}` : b.kind === "h3" ? `h3:${b.id ?? ""}` : "p";

function anchors(c: PrivacyContent): string[] {
  return c.sections.flatMap((s) => [s.id, ...(s.aliases ?? []), ...s.blocks.flatMap((b) => (b.kind === "h3" && b.id ? [b.id] : []))]);
}

function allHtml(c: PrivacyContent): string[] {
  return [
    ...c.intro,
    ...c.sections.flatMap((s) => [
      s.title,
      ...s.blocks.flatMap((b) => (b.kind === "p" || b.kind === "h3" ? [b.html] : b.kind === "ul" ? b.items : [b.caption, ...b.head, ...b.rows.flat()])),
    ]),
  ];
}

describe("privacy content", () => {
  test("privacy content keys match between en and de", () => {
    expect(de.sections.map((s) => [s.id, s.aliases ?? []])).toEqual(en.sections.map((s) => [s.id, s.aliases ?? []]));
    expect(de.sections.map((s) => s.blocks.map(shape))).toEqual(en.sections.map((s) => s.blocks.map(shape)));
    expect(de.intro).toHaveLength(en.intro.length);
  });

  test("sections are numbered in order", () => {
    for (const c of [en, de]) expect(c.sections.map((s) => s.title.split(".")[0])).toEqual(c.sections.map((_, i) => String(i + 1)));
  });

  test("anchors are unique and include every anchor that is linked from elsewhere", () => {
    for (const c of [en, de]) {
      const list = anchors(c);
      expect(new Set(list).size).toBe(list.length);
      expect(list).toEqual(expect.arrayContaining([...REQUIRED_ANCHORS, ...LEGACY_ANCHORS]));
    }
  });

  test("in-page links point at anchors that exist", () => {
    for (const c of [en, de]) {
      const ids = new Set(anchors(c));
      const targets = allHtml(c).flatMap((h) => [...h.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]!));
      expect(targets.filter((id) => !ids.has(id))).toEqual([]);
    }
  });

  test("German internal links stay on German pages, English ones on English pages", () => {
    const internal = (c: PrivacyContent) => allHtml(c).flatMap((h) => [...h.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]!));
    expect(internal(de).filter((href) => !href.startsWith("/de/"))).toEqual([]);
    expect(internal(en).filter((href) => href.startsWith("/de/"))).toEqual([]);
  });

  test("no em dashes", () => {
    for (const c of [en, de]) expect(allHtml(c).filter((h) => h.includes("\u2014"))).toEqual([]);
  });

  test("the minimum age is 16 in both languages", () => {
    expect(en.sections.find((s) => s.id === "children")?.blocks.some((b) => b.kind === "p" && b.html.includes("16"))).toBe(true);
    expect(de.sections.find((s) => s.id === "children")?.blocks.some((b) => b.kind === "p" && b.html.includes("16"))).toBe(true);
  });
});

const DIST = join(process.cwd(), "dist");
const pages = { en: join(DIST, "privacy-policy/index.html"), de: join(DIST, "de/datenschutz/index.html") };
const built = existsSync(pages.en) && existsSync(pages.de);

describe.skipIf(!built)("built privacy pages", () => {
  test.each(Object.entries(pages))("%s page has every linked and legacy anchor", (_, file) => {
    const html = readFileSync(file, "utf8");
    const missing = [...REQUIRED_ANCHORS, ...LEGACY_ANCHORS].filter((id) => !html.includes(`id="${id}"`));
    expect(missing).toEqual([]);
  });

  test("the German page has the #children anchor the terms page links to", () => {
    expect(readFileSync(pages.de, "utf8")).toContain('id="children"');
  });

  test("the two pages name each other as language alternates", () => {
    for (const file of Object.values(pages)) {
      const html = readFileSync(file, "utf8");
      expect(html).toContain('hreflang="de" href="https://musclequest.app/de/datenschutz/"');
      expect(html).toContain('hreflang="en-GB" href="https://musclequest.app/privacy-policy/"');
    }
  });
});

if (!built) console.warn("privacy.test.ts: built-page checks skipped, run `npm run build` first.");
