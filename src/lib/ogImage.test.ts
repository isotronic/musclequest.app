import { describe, expect, test } from "vitest";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { ogImageFor } from "./ogImage";
import { allPlans } from "./plans";

const pub = (src: string) => join(process.cwd(), "public", src);

describe("ogImageFor (plan 161, SEO-03)", () => {
  test("home and coach per language", () => {
    expect(ogImageFor("home", "en").src).toBe("/og-image.png");
    expect(ogImageFor("home", "de").src).toBe("/og-image.de.png");
    expect(ogImageFor("coach", "en").src).toBe("/og-coach.png");
    expect(ogImageFor("coach", "de").src).toBe("/og-coach.de.png");
  });
  test("a plan gets its own image in the page's language", () => {
    const slug = allPlans()[0]!.slug;
    expect(ogImageFor({ plan: slug }, "en").src).toBe(`/og/plans/${slug}.png`);
    expect(ogImageFor({ plan: slug }, "de").src).toBe(`/og/plans/${slug}.de.png`);
  });
  test("an unknown plan falls back to the language's home image, never a missing file", () => {
    expect(ogImageFor({ plan: "no-such-plan" }, "en")).toEqual(ogImageFor("home", "en"));
    expect(ogImageFor({ plan: "no-such-plan" }, "de")).toEqual(ogImageFor("home", "de"));
  });
  test("alts are non-empty and in the page's language", () => {
    const slug = allPlans()[0]!.slug;
    expect(ogImageFor("home", "en").alt).toContain("actually free");
    expect(ogImageFor("home", "de").alt).toContain("wirklich kostenlos");
    expect(ogImageFor("coach", "de").alt).toContain("Jeden Satz sehen");
    expect(ogImageFor({ plan: slug }, "en").alt).toContain("days a week");
    expect(ogImageFor({ plan: slug }, "de").alt).toContain("Tage pro Woche");
  });
  test("every image it can return exists, is a PNG under 300 KB", () => {
    const pages = ["home", "coach", ...allPlans().map((p) => ({ plan: p.slug }))] as const;
    for (const page of pages) {
      for (const locale of ["en", "de"] as const) {
        const { src } = ogImageFor(page, locale);
        expect(existsSync(pub(src)), src).toBe(true);
        expect(src.endsWith(".png")).toBe(true);
        expect(statSync(pub(src)).size, src).toBeLessThan(300 * 1024);
      }
    }
  });
});
