import { describe, expect, test } from "vitest";
import { existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { lastmodFor, sourcesFor } from "./lastmod";

const SITE = "https://musclequest.app";

describe("sourcesFor", () => {
  test("home in both languages reads the home view and content", () => {
    for (const url of [`${SITE}/`, `${SITE}/de/`]) {
      expect(sourcesFor(url)).toEqual(["src/views/HomePage.astro", "src/content/home"]);
    }
  });
  test("a plan page and the plans index read plans.json and the site's plan copy", () => {
    expect(sourcesFor(`${SITE}/plans/3-day-full-body/`)).toEqual([
      "src/views/PlanPage.astro",
      "src/content/plans.json",
      "src/content/plans",
    ]);
    expect(sourcesFor(`${SITE}/de/plaene/3-day-full-body/`)).toEqual(sourcesFor(`${SITE}/plans/3-day-full-body/`));
    expect(sourcesFor(`${SITE}/plans/`)).toEqual([
      "src/views/PlansIndexPage.astro",
      "src/content/plans.json",
      "src/content/plans",
    ]);
    expect(sourcesFor(`${SITE}/de/plaene/`)).toEqual(sourcesFor(`${SITE}/plans/`));
  });
  test("the coach page and the legal pages with German slugs", () => {
    expect(sourcesFor(`${SITE}/de/coach/`)).toEqual(["src/views/CoachPage.astro", "src/content/coach"]);
    expect(sourcesFor(`${SITE}/de/datenschutz/`)).toEqual(sourcesFor(`${SITE}/privacy-policy/`));
    expect(sourcesFor(`${SITE}/de/nutzungsbedingungen/`)).toEqual(sourcesFor(`${SITE}/terms/`));
    expect(sourcesFor(`${SITE}/de/impressum/`)).toEqual(sourcesFor(`${SITE}/imprint/`));
  });
  test("an unknown URL has no sources", () => {
    expect(sourcesFor(`${SITE}/nope/`)).toBeUndefined();
    expect(sourcesFor(`${SITE}/plans/a/b/`)).toBeUndefined();
  });
});

describe("lastmodFor", () => {
  test("asks git about the page's sources and returns the date", () => {
    const asked: string[][] = [];
    const date = lastmodFor(`${SITE}/coach/`, (files) => (asked.push(files), "2026-12-08T10:00:00+00:00"));
    expect(date).toBe("2026-12-08T10:00:00+00:00");
    expect(asked).toEqual([["src/views/CoachPage.astro", "src/content/coach"]]);
  });
  test("no date for an unknown URL or when git has none", () => {
    expect(lastmodFor(`${SITE}/nope/`, () => "2026-01-01T00:00:00Z")).toBeUndefined();
    expect(lastmodFor(`${SITE}/`, () => undefined)).toBeUndefined();
  });
});

describe("every page", () => {
  // A new page needs a line in ROUTES, or the sitemap gives it no date.
  const pages = (readdirSync("src/pages", { recursive: true }) as string[])
    .filter((f) => f.endsWith(".astro") && !f.endsWith("404.astro"))
    .map(
      (f) =>
        "/" +
        relative(".", f)
          .replace(/\.astro$/, "")
          .replace(/(^|\/)index$/, "")
          .replace(/\[slug\]/, "some-slug")
    )
    .map((p) => (p.endsWith("/") ? p : `${p}/`));
  test.each(pages)("%s has sources that exist", (path) => {
    const sources = sourcesFor(`${SITE}${path}`);
    expect(sources, path).toBeDefined();
    for (const s of sources!) expect(existsSync(join(process.cwd(), s)), s).toBe(true);
  });
});
