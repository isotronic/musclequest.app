import { describe, expect, test } from "vitest";
import { demoLinkFor, exerciseAnimationUrl, MEDIA_BASE_URL } from "./media";
import { allPlans } from "./plans";

describe("exerciseAnimationUrl", () => {
  test("joins the media base and the library path with one slash", () => {
    expect(exerciseAnimationUrl("/exercise-webp/x.webp")).toBe("https://media.musclequest.app/exercise-webp/x.webp");
    expect(exerciseAnimationUrl("exercise-webp/x.webp")).toBe("https://media.musclequest.app/exercise-webp/x.webp");
    expect(MEDIA_BASE_URL.endsWith("/")).toBe(false);
  });
});

describe("demoLinkFor", () => {
  test("an exercise without an animation gets no link", () => {
    expect(demoLinkFor({ animation: undefined })).toBeNull();
    expect(demoLinkFor({})).toBeNull();
  });
  test("an exercise with one links its URL", () => {
    expect(demoLinkFor({ animation: "/exercise-webp/barbell_bench_press.webp" })).toBe(
      "https://media.musclequest.app/exercise-webp/barbell_bench_press.webp"
    );
  });
  test("every exercise in the synced plans has an animation", () => {
    for (const p of allPlans())
      for (const w of p.workouts)
        for (const e of w.exercises) expect(demoLinkFor(e), `${p.slug} ${e.name.en}`).not.toBeNull();
  });
});
