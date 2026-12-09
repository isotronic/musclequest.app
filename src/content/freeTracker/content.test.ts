import { describe, expect, test } from "vitest";
import { freeTracker as en } from "./en";
import { freeTracker as de } from "./de";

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
});
