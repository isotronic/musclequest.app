import { describe, expect, test } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { terms as en } from "./en";
import { terms as de } from "./de";
import { privacy as privacyEn } from "../privacy/en";
import type { TermsBlock, TermsContent } from "./types";

const shape = (b: TermsBlock) => (b.kind === "ul" ? `ul:${b.items.length}` : "p");

function allHtml(c: TermsContent): string[] {
  return [...c.intro, ...c.sections.flatMap((s) => [s.title, ...s.blocks.flatMap((b) => (b.kind === "p" ? [b.html] : b.items))])];
}

describe("terms content", () => {
  test("terms content keys match between en and de", () => {
    expect(de.sections.map((s) => s.id)).toEqual(en.sections.map((s) => s.id));
    expect(de.sections.map((s) => s.blocks.map(shape))).toEqual(en.sections.map((s) => s.blocks.map(shape)));
    expect(de.intro).toHaveLength(en.intro.length);
  });

  test("sections are numbered in order and anchors are unique", () => {
    for (const c of [en, de]) {
      expect(c.sections.map((s) => s.title.split(".")[0])).toEqual(c.sections.map((_, i) => String(i + 1)));
      expect(new Set(c.sections.map((s) => s.id)).size).toBe(c.sections.length);
    }
  });

  test("German internal links stay on German pages, English ones on English pages", () => {
    const internal = (c: TermsContent) => allHtml(c).flatMap((h) => [...h.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]!));
    expect(internal(de).filter((href) => !href.startsWith("/de/"))).toEqual([]);
    expect(internal(en).filter((href) => href.startsWith("/de/"))).toEqual([]);
  });

  test("the privacy anchor the terms link to exists", () => {
    expect(privacyEn.sections.some((s) => s.id === "children")).toBe(true);
  });

  test("no em dashes", () => {
    for (const c of [en, de]) expect(allHtml(c).filter((h) => h.includes("—"))).toEqual([]);
  });

  test("the minimum age is 16 in both languages", () => {
    for (const c of [en, de]) expect(c.sections.find((s) => s.id === "age")?.blocks.some((b) => b.kind === "p" && b.html.includes("16"))).toBe(true);
  });

  test("the governing law is England and Wales and the consumer keeps local protection", () => {
    expect(JSON.stringify(en.sections.find((s) => s.id === "law"))).toContain("England and Wales");
    expect(JSON.stringify(en.sections.find((s) => s.id === "law"))).toContain("consumer");
    expect(JSON.stringify(de.sections.find((s) => s.id === "law"))).toContain("England und Wales");
    expect(JSON.stringify(de.sections.find((s) => s.id === "law"))).toContain("Verbraucher");
  });
});

const DIST = join(process.cwd(), "dist");
const pages = { en: join(DIST, "terms/index.html"), de: join(DIST, "de/nutzungsbedingungen/index.html") };
const built = existsSync(pages.en) && existsSync(pages.de);

describe.skipIf(!built)("built terms pages", () => {
  test("the two pages name each other as language alternates", () => {
    for (const file of Object.values(pages)) {
      const html = readFileSync(file, "utf8");
      expect(html).toContain('hreflang="de" href="https://musclequest.app/de/nutzungsbedingungen/"');
      expect(html).toContain('hreflang="en-GB" href="https://musclequest.app/terms/"');
    }
  });

  test("the footer links to the terms in its own language", () => {
    expect(readFileSync(pages.en, "utf8")).toContain('href="/terms/"');
    expect(readFileSync(pages.de, "utf8")).toContain('href="/de/nutzungsbedingungen/"');
  });
});

if (!built) console.warn("terms.test.ts: built-page checks skipped, run `npm run build` first.");
