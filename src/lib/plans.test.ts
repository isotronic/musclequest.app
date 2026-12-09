import { describe, expect, test } from "vitest";
import { intros as introsDe } from "../content/plans/intro.de";
import { intros as introsEn } from "../content/plans/intro.en";
import { allPlans, equipmentLabel, formatRest, introFor, parsePlans, planMetaDescription, planMetaTitle, setsTimesReps } from "./plans";
import { SITE_LOCALES, planPath, plansPath } from "../i18n/ui";
import { home as homeEn } from "../content/home/en";
import { home as homeDe } from "../content/home/de";

const plans = allPlans();

describe("plans.json", () => {
  test("has the premade plans, 2 to 6 days a week (the index copy says so)", () => {
    expect(plans.length).toBeGreaterThanOrEqual(11);
    expect(Math.min(...plans.map((p) => p.daysPerWeek))).toBe(2);
    expect(Math.max(...plans.map((p) => p.daysPerWeek))).toBe(6);
  });
  test("the home tile's count matches", () => {
    expect(homeEn.more.tiles.find((t) => t.id === "plans")!.text).toContain("eleven");
    expect(homeDe.more.tiles.find((t) => t.id === "plans")!.text).toContain("elf");
    expect(plans).toHaveLength(11);
  });
  test("slugs are unique and German names exist for every plan and workout", () => {
    expect(new Set(plans.map((p) => p.slug)).size).toBe(plans.length);
    for (const p of plans) {
      expect(p.name.de).toBeTruthy();
      for (const w of p.workouts) expect(w.name.de).toBeTruthy();
    }
  });
  test("rejects a duplicate slug and a bad rep string", () => {
    const one = { ...plans[0]! };
    expect(() => parsePlans({ plans: [one, one] })).toThrow(/Duplicate/);
    const bad = { ...one, workouts: [{ name: one.workouts[0]!.name, exercises: [{ ...one.workouts[0]!.exercises[0]!, reps: "8-10" }] }] };
    expect(() => parsePlans({ plans: [bad] })).toThrow();
  });
});

describe("intros", () => {
  test("every synced plan has an intro in English and German, and no intro is left over", () => {
    const slugs = plans.map((p) => p.slug).sort();
    expect(Object.keys(introsEn).sort()).toEqual(slugs);
    expect(Object.keys(introsDe).sort()).toEqual(slugs);
  });
  test("intros are short, with no em dash", () => {
    for (const [slug, e] of Object.entries(introsEn)) {
      expect(e.intro.length, slug).toBeLessThan(300);
      expect(e.intro, slug).not.toContain("—");
      expect(introsDe[slug]!.intro, slug).not.toContain("—");
      expect(Boolean(introsDe[slug]!.equipment), slug).toBe(Boolean(e.equipment));
    }
  });
  test("a missing intro fails loudly", () => {
    expect(() => introFor("en", "nope")).toThrow(/intro\.en\.ts/);
  });
});

describe("formatting", () => {
  test("sets and reps", () => {
    expect(setsTimesReps({ workingSets: 3, reps: "8–10" })).toBe("3 × 8–10");
  });
  test("rest", () => {
    expect(formatRest(150, "en")).toBe("2 min 30 s");
    expect(formatRest(60, "en")).toBe("1 min");
    expect(formatRest(45, "en")).toBe("45 s");
    expect(formatRest(0, "en")).toBe("0 s");
    expect(formatRest(150, "de")).toBe("2 Min. 30 Sek.");
  });
  test("equipment label falls back to the app's, and an intro can replace it", () => {
    const pullup = plans.find((p) => p.slug === "bodyweight-3-days")!;
    expect(equipmentLabel(pullup, "en")).toBe("Pull-up bar and parallel bars");
    const growth = plans.find((p) => p.slug === "beginner-growth-3-days")!;
    expect(equipmentLabel(growth, "de")).toBe("Fitnessstudio");
  });
});

describe("meta", () => {
  test.each(SITE_LOCALES.flatMap((l) => plans.map((p) => [l, p.slug] as const)))("%s %s: title at most 60, description 70 to 160", (locale, slug) => {
    const plan = plans.find((p) => p.slug === slug)!;
    const title = planMetaTitle(plan, locale);
    const description = planMetaDescription(plan, locale);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(title).toContain("MuscleQuest");
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(`${title}${description}`).not.toContain("—");
  });
  test("paths", () => {
    expect(planPath("en", "classic-5x5")).toBe("/plans/classic-5x5/");
    expect(planPath("de", "classic-5x5")).toBe("/de/plaene/classic-5x5/");
    expect(plansPath("de")).toBe("/de/plaene/");
  });
});
