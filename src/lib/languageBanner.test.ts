import { describe, expect, test } from "vitest";
import { shouldOfferGerman } from "./languageBanner";

describe("shouldOfferGerman", () => {
  test("a German browser on the English page with no stored choice", () => {
    expect(shouldOfferGerman("en", ["de-DE"], null)).toBe(true);
    expect(shouldOfferGerman("en", ["DE-at", "en"], null)).toBe(true);
  });
  test("only the first preferred language counts", () => {
    expect(shouldOfferGerman("en", ["en-GB", "de"], null)).toBe(false);
  });
  test("never after a choice, never on the German page, never without languages", () => {
    expect(shouldOfferGerman("en", ["de"], "en")).toBe(false);
    expect(shouldOfferGerman("en", ["de"], "de")).toBe(false);
    expect(shouldOfferGerman("de", ["de"], null)).toBe(false);
    expect(shouldOfferGerman("en", [], null)).toBe(false);
    expect(shouldOfferGerman("en", ["dee"], null)).toBe(false);
  });
});
