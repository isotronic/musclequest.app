import { describe, expect, test } from "vitest";
import { MIN_INSTALLS, MIN_RATING, proof, quotesFor, roundedInstalls, showsRatingAndInstalls } from "./proof";

describe("showsRatingAndInstalls", () => {
  test("hides while either number is missing", () => {
    expect(showsRatingAndInstalls({ rating: null, installs: null })).toBe(false);
    expect(showsRatingAndInstalls({ rating: 4.8, installs: null })).toBe(false);
    expect(showsRatingAndInstalls({ rating: null, installs: 5000 })).toBe(false);
  });
  test("shows only at rating >= 4.3 and installs >= 1,000", () => {
    expect(MIN_RATING).toBe(4.3);
    expect(MIN_INSTALLS).toBe(1000);
    expect(showsRatingAndInstalls({ rating: 4.3, installs: 1000 })).toBe(true);
    expect(showsRatingAndInstalls({ rating: 4.29, installs: 50_000 })).toBe(false);
    expect(showsRatingAndInstalls({ rating: 4.9, installs: 999 })).toBe(false);
  });
  test("the shipped constant is empty, so nothing shows today", () => {
    expect(proof.rating).toBeNull();
    expect(proof.installs).toBeNull();
    expect(proof.quotes).toEqual([]);
    expect(showsRatingAndInstalls()).toBe(false);
    expect(proof.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("quotesFor", () => {
  test("keeps only the page's language", () => {
    const quotes = [
      { text: "a", name: "A", lang: "en" as const },
      { text: "b", name: "B", lang: "de" as const },
    ];
    expect(quotesFor("de", { quotes }).map((q) => q.text)).toEqual(["b"]);
  });
});

describe("roundedInstalls", () => {
  test("rounds down to the Play Store's steps", () => {
    expect(roundedInstalls(1_234)).toBe(1_000);
    expect(roundedInstalls(7_900)).toBe(5_000);
    expect(roundedInstalls(10_000)).toBe(10_000);
    expect(roundedInstalls(640_000)).toBe(500_000);
  });
});
