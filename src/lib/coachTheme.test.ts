import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { COACH_THEME_COLOURS, storedCoachTheme } from "./coachTheme";

describe("storedCoachTheme", () => {
  test("only a stored dark is dark", () => {
    expect(storedCoachTheme("dark")).toBe("dark");
    expect(storedCoachTheme("light")).toBe("light");
    expect(storedCoachTheme(null)).toBe("light");
    expect(storedCoachTheme("Dark")).toBe("light");
  });
  test("the browser chrome colours are the coach canvases in global.css", () => {
    const css = readFileSync(new URL("../styles/global.css", import.meta.url), "utf8");
    const canvas = (selector: string) => new RegExp(`${selector.replace(/[[\]"]/g, "\\$&")} \\{[^}]*--color-bg: (#[0-9a-f]{6});`).exec(css)?.[1];
    expect(canvas('body[data-variant="coach"]')).toBe(COACH_THEME_COLOURS.light);
    expect(canvas('html[data-theme="dark"] body[data-variant="coach"]')).toBe(COACH_THEME_COLOURS.dark);
  });
});
