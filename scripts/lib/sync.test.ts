import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, test } from "vitest";
import { buildContent, slugify, writeContent } from "./sync";

const FIXTURE = fileURLToPath(new URL("../__fixtures__/app", import.meta.url));
const tmp: string[] = [];
const tempDir = () => {
  const d = mkdtempSync(join(tmpdir(), "mq-sync-"));
  tmp.push(d);
  return d;
};
afterEach(() => tmp.splice(0).forEach((d) => rmSync(d, { recursive: true, force: true })));

test("uses translations where present", () => {
  const { help, changelog } = buildContent(FIXTURE);
  const plate = help.groups[0]!.sections[0]!;
  expect(plate.title).toEqual({
    en: "Plate Calculator",
    de: "Scheibenrechner",
    es: "Plate Calculator",
    fr: "Plate Calculator",
  });
  const first = changelog.releases.at(-1)!.entries[0]!;
  expect(first.message.de).toContain("MuscleQuest ist da!");
});

test("falls back to English for empty or missing translations and counts them", () => {
  const { help, missing } = buildContent(FIXTURE);
  const rest = help.groups[0]!.sections[1]!;
  expect(rest.title.de).toBe("Rest Timer");
  expect(missing.en).toBe(0);
  expect(missing.de).toBeGreaterThan(0);
  expect(missing.fr).toBeGreaterThan(missing.de);
});

test("orders releases and entries newest first and drops empty releases", () => {
  const { changelog } = buildContent(FIXTURE);
  expect(changelog.releases.map((r) => r.version)).toEqual(["1.0", "0.8"]);
});

test("fails on a missing app dir", () => {
  expect(() => buildContent("/nonexistent/MuscleQuest")).toThrow(/MuscleQuest/);
});

test("fails when a locale file is missing", () => {
  const dir = tempDir();
  cpSync(FIXTURE, dir, { recursive: true });
  rmSync(join(dir, "locales/fr/messages.po"));
  expect(() => buildContent(dir)).toThrow(/fr\/messages\.po/);
});

test("fails on an entry pointing at an unknown release", () => {
  const dir = tempDir();
  cpSync(FIXTURE, dir, { recursive: true });
  const f = join(dir, "constants/WhatsNew.ts");
  writeFileSync(f, readFileSync(f, "utf8").replace('release: "1.0"', 'release: "9.9"'));
  expect(() => buildContent(dir)).toThrow(/9\.9/);
});

test("writes pretty, deterministic JSON and leaves no temp files", () => {
  const out = tempDir();
  const content = buildContent(FIXTURE);
  writeContent(out, content);
  const a = readFileSync(join(out, "help.json"), "utf8");
  writeContent(out, buildContent(FIXTURE));
  expect(readFileSync(join(out, "help.json"), "utf8")).toBe(a);
  expect(a.endsWith("\n")).toBe(true);
  expect(existsSync(join(out, "help.json.tmp"))).toBe(false);
});

test("gives the anchor to the topic when a group's topic shares its id", () => {
  const dir = tempDir();
  cpSync(FIXTURE, dir, { recursive: true });
  const f = join(dir, "constants/HelpData.ts");
  writeFileSync(f, readFileSync(f, "utf8").replace('id: "plate-calculator"', 'id: "training"'));
  const group = buildContent(dir).help.groups[0]!;
  expect(group.id).toBe("training-group");
  expect(group.sections[0]!.id).toBe("training");
});

describe("premade plans", () => {
  test("lists the bundled plan files once each, ordered beginner first", () => {
    const { plans } = buildContent(FIXTURE).plans;
    expect(plans.map((p) => p.slug)).toEqual(["classic-5x5", "4-day-upper-lower-split"]);
    expect(plans.map((p) => p.appPlanId)).toEqual([9, 2]);
  });

  test("keeps the facts from the app's plan meta", () => {
    const [classic, split] = buildContent(FIXTURE).plans.plans;
    expect(classic).toMatchObject({
      level: "beginner",
      goal: "strength",
      equipment: "gym",
      daysPerWeek: 3,
      sessionMinutes: 55,
    });
    expect(split).toMatchObject({ level: "intermediate", daysPerWeek: 4, sessionMinutes: 60 });
  });

  test("names come from the catalogue, falling back to English when untranslated", () => {
    const split = buildContent(FIXTURE).plans.plans[1]!;
    expect(split.name).toEqual({ en: "4-Day Upper/Lower Split", de: "4-Tage-Split Oberkörper/Unterkörper" });
    expect(split.workouts.map((w) => w.name)).toEqual([
      { en: "Upper 1", de: "Oberkörper 1" },
      { en: "Lower 1", de: "Lower 1" },
    ]);
  });

  test("writes working sets, warm-up count, a rep range, and the most common rest", () => {
    const bench = buildContent(FIXTURE).plans.plans[1]!.workouts[0]!.exercises[0]!;
    expect(bench).toEqual({
      name: { en: "Barbell Bench Press", de: "Langhantel-Bankdrücken" },
      warmupSets: 2,
      workingSets: 3,
      reps: "6–8",
      restSeconds: 150,
      animation: "/exercise-webp/barbell_bench_press.webp",
    });
    const squat = buildContent(FIXTURE).plans.plans[0]!.workouts[0]!.exercises[0]!;
    expect(squat).toMatchObject({ warmupSets: 0, workingSets: 5, reps: "5", restSeconds: 180 });
  });

  test("exercise names come from the exercise library, German from exercise_translations and English where a row is missing", () => {
    const split = buildContent(FIXTURE).plans.plans[1]!;
    expect(split.workouts[0]!.exercises.map((e) => e.name)).toEqual([
      { en: "Barbell Bench Press", de: "Langhantel-Bankdrücken" },
      { en: "Pull-up (library name)", de: "Pull-up (library name)" },
    ]);
    expect(buildContent(FIXTURE).germanNameMisses).toEqual([12]);
  });

  test("the animation path comes from the library's animated_url, and an exercise without one has none", () => {
    const split = buildContent(FIXTURE).plans.plans[1]!;
    const [bench, pullup] = split.workouts[0]!.exercises;
    expect(bench!.animation).toBe("/exercise-webp/barbell_bench_press.webp");
    expect(pullup).not.toHaveProperty("animation");
  });

  test("fails on an exercise id the library does not have", () => {
    const dir = tempDir();
    cpSync(FIXTURE, dir, { recursive: true });
    const f = join(dir, "assets/data/classic-5x5.json");
    writeFileSync(f, readFileSync(f, "utf8").replace('"exercise_id": 33', '"exercise_id": 34'));
    expect(() => buildContent(dir)).toThrow(/exercise 34/);
  });

  test("fails with a named error when sets or exercises are not arrays", () => {
    for (const [from, to, what] of [
      [/"sets"/, '"setz"', /no sets array/],
      [/"exercises"/, '"exercisez"', /no exercises array/],
    ] as const) {
      const dir = tempDir();
      cpSync(FIXTURE, dir, { recursive: true });
      const f = join(dir, "assets/data/classic-5x5.json");
      const text = readFileSync(f, "utf8");
      const edited = text.replace(from, to);
      expect(edited).not.toBe(text);
      writeFileSync(f, edited);
      expect(() => buildContent(dir)).toThrow(what);
    }
  });

  test("leaves out deleted workouts", () => {
    expect(buildContent(FIXTURE).plans.plans[1]!.workouts).toHaveLength(2);
  });

  test("slugs come from the English name", () => {
    expect(slugify("Beginner Growth (3 Days)")).toBe("beginner-growth-3-days");
    expect(slugify("5-Day Push/Pull/Legs")).toBe("5-day-push-pull-legs");
  });

  test("fails on a plan without an entry in the plan meta", () => {
    const dir = tempDir();
    cpSync(FIXTURE, dir, { recursive: true });
    const f = join(dir, "constants/premadePlanMeta.ts");
    writeFileSync(f, readFileSync(f, "utf8").replace("  9: {", "  99: {"));
    expect(() => buildContent(dir)).toThrow(/plan 9 "Classic 5x5"/);
  });

  test("fails on a workout name the app has no message for", () => {
    const dir = tempDir();
    cpSync(FIXTURE, dir, { recursive: true });
    const f = join(dir, "assets/data/classic-5x5.json");
    writeFileSync(f, readFileSync(f, "utf8").replace("Workout A", "Workout Z"));
    expect(() => buildContent(dir)).toThrow(/Workout Z/);
  });

  test("a plan already on the site keeps its slug when the app renames it", () => {
    const { plans } = buildContent(FIXTURE, new Map([[9, "five-by-five-old-name"]])).plans;
    expect(plans.map((p) => p.slug)).toEqual(["five-by-five-old-name", "4-day-upper-lower-split"]);
  });

  test("writes plans.json", () => {
    const out = tempDir();
    writeContent(out, buildContent(FIXTURE));
    expect(JSON.parse(readFileSync(join(out, "plans.json"), "utf8")).plans).toHaveLength(2);
  });
});
