import { describe, expect, test } from "vitest";
import { weekLayout, weekWithWorkouts } from "./planWeek";
import { allPlans } from "./plans";

const T = "train";
const R = "rest";

describe("weekLayout", () => {
  test.each([
    [2, [T, R, R, T, R, R, R]],
    [3, [T, R, T, R, T, R, R]],
    [4, [T, T, R, T, T, R, R]],
    [5, [T, T, T, R, T, T, R]],
    [6, [T, T, T, T, T, T, R]],
  ] as const)("%i days", (days, expected) => {
    const week = weekLayout(days);
    expect(week).toEqual(expected);
    expect(week).toHaveLength(7);
    expect(week.filter((d) => d === T)).toHaveLength(days);
  });
  test("every plan's days per week has a layout", () => {
    for (const p of allPlans())
      expect(
        weekLayout(p.daysPerWeek).filter((d) => d === T),
        p.slug
      ).toHaveLength(p.daysPerWeek);
  });
  test("a count it has no rule for throws", () => {
    expect(() => weekLayout(1)).toThrow();
    expect(() => weekLayout(7)).toThrow();
  });
});

describe("weekWithWorkouts", () => {
  test("training days take the workouts in order and repeat them when the plan has fewer workouts than days", () => {
    expect(weekWithWorkouts(3, ["A", "B"])).toEqual(["A", null, "B", null, "A", null, null]);
    expect(weekWithWorkouts(2, ["Day 1", "Day 2"])).toEqual(["Day 1", null, null, "Day 2", null, null, null]);
  });
});
