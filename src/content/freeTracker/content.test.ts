import { describe, expect, test } from "vitest";
import { freeTracker as en } from "./en";
import { freeTracker as de } from "./de";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FREE_TRACKER_PATHS } from "./index";

const shape = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(shape)
    : v && typeof v === "object"
      ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]))
      : typeof v;
const text = (v: unknown) => JSON.stringify(v);

describe("free tracker landing", () => {
  test("both languages have the same shape", () => {
    expect(shape(de)).toEqual(shape(en));
  });
  test("no em dash and no competitor names", () => {
    for (const c of [en, de]) {
      expect(text(c)).not.toContain("—");
      expect(text(c)).not.toMatch(/Hevy|Strong|JEFIT|Boostcamp/);
    }
  });
  test("the iPhone answer is honest", () => {
    expect(en.faq.items.find((i) => /iPhone/.test(i.question))!.answer).toBe("Android today. iPhone is planned.");
    expect(de.faq.items.find((i) => /iPhone/.test(i.question))!.answer).toBe("Heute für Android. iPhone ist geplant.");
  });
  test("the FAQ answers the four questions the search asks", () => {
    expect(en.faq.items.map((i) => i.question)).toEqual(
      expect.arrayContaining([
        "Is there a catch?",
        "Do I need an account?",
        "Does it work offline?",
        "Is it on iPhone?",
      ])
    );
  });
  test("meta fits: title at most 60, description 70 to 160", () => {
    for (const c of [en, de]) {
      expect(c.meta.title.length).toBeLessThanOrEqual(60);
      expect(c.meta.description.length).toBeGreaterThanOrEqual(70);
      expect(c.meta.description.length).toBeLessThanOrEqual(160);
    }
  });
  test("the sitemap pairs the two paths, and every badge on the page is tagged free-tracker", () => {
    const config = readFileSync(join(process.cwd(), "astro.config.mjs"), "utf8");
    expect(config).toContain(`["https://musclequest.app${FREE_TRACKER_PATHS.en}", "https://musclequest.app${FREE_TRACKER_PATHS.de}"]`);
    const view = readFileSync(join(process.cwd(), "src/views/FreeTrackerPage.astro"), "utf8");
    expect(view.match(/placement=("free-tracker"|\{)/g)).toEqual(['placement="free-tracker"', 'placement="free-tracker"', 'placement="free-tracker"']);
  });
});
