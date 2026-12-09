import { describe, expect, test } from "vitest";
import en from "./en.json";
import de from "./de.json";
import { htmlLang, localePath, ogLocale, t } from "./ui";

describe("t", () => {
  test("returns the English string", () => {
    expect(t("en", "nav.help")).toBe("Help");
  });
  test("returns the German string", () => {
    expect(t("de", "nav.help")).toBe("Hilfe");
  });
  test("falls back to English for a locale without a dictionary", () => {
    expect(t("es", "nav.help")).toBe("Help");
  });
  test("the German dictionary has exactly the English keys, none empty", () => {
    expect(Object.keys(de).sort()).toEqual(Object.keys(en).sort());
    expect(Object.entries(de).filter(([, v]) => !v.trim())).toEqual([]);
  });
  test("has the coach nav keys in English and German", () => {
    expect(t("en", "nav.forCoaches")).toBe("For coaches");
    expect(t("en", "nav.how")).toBe("How it works");
    expect(t("en", "nav.signIn")).toBe("Sign in");
    expect(t("en", "nav.requestAccess")).toBe("Request access");
    expect(t("de", "nav.forCoaches")).toBe("Für Trainer");
    expect(t("de", "nav.how")).toBe("So funktioniert es");
    expect(t("de", "nav.signIn")).toBe("Anmelden");
    expect(t("de", "nav.requestAccess")).toBe("Zugang anfragen");
    expect(t("en", "nav.pricing")).toBe("Pricing");
    expect(t("de", "nav.pricing")).toBe("Preise");
    expect(t("en", "nav.getAppShort")).toBe("Get the app");
    expect(t("de", "nav.getAppShort")).toBe("App holen");
  });
  test("plan pages say what the button does and where the plan is in the app (UI-P1)", () => {
    expect(t("en", "plans.get.cta")).toBe("Get the free app to run this plan");
    expect(t("de", "plans.get.cta")).toBe("Hol dir die kostenlose App für diesen Plan");
    expect(t("en", "plans.get.path")).toBe("In the app: Plans, Premade plans, {name}.");
    expect(t("de", "plans.get.path")).toBe("In der App: Pläne, Vorgefertigte Pläne, {name}.");
  });
  test("placeholders survive translation", () => {
    for (const [key, value] of Object.entries(en)) {
      const placeholders = value.match(/\{\w+\}/g) ?? [];
      for (const p of placeholders) expect(de[key as keyof typeof de], key).toContain(p);
    }
  });
});

describe("localePath", () => {
  test("keeps a query string after the path", () => {
    expect(localePath("en", "/coach/?src=home")).toBe("/coach/?src=home");
    expect(localePath("de", "/coach/?src=home")).toBe("/de/coach/?src=home");
    expect(localePath("de", "/coach?src=home#request")).toBe("/de/coach/?src=home#request");
  });
  test("default locale has no prefix", () => {
    expect(localePath("en", "/help/")).toBe("/help/");
    expect(localePath("en", "/")).toBe("/");
  });
  test("other locales are prefixed", () => {
    expect(localePath("de", "/help/")).toBe("/de/help/");
    expect(localePath("fr", "/")).toBe("/fr/");
  });
  test("keeps anchors and adds the trailing slash before them", () => {
    expect(localePath("en", "/#faq")).toBe("/#faq");
    expect(localePath("es", "/help#plans")).toBe("/es/help/#plans");
  });
  test("rejects relative paths", () => {
    expect(() => localePath("en", "help/")).toThrow();
  });
});

test("htmlLang", () => {
  expect(htmlLang("en")).toBe("en-GB");
  expect(htmlLang("es")).toBe("es");
  expect(ogLocale("de")).toBe("de_DE");
});
