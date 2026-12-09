import { existsSync, readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { COACH_LIGHT_THEME_AVAILABLE, COACH_THEME_COLOURS, storedCoachTheme } from "./coachTheme";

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

// The built pages (npm run build runs before npm test). With light mode held back the coach page is
// dark in the markup, with no switch and no theme script; with the flag on, both come back.
describe("the built coach pages", () => {
  const pages = ["../../dist/coach/index.html", "../../dist/de/coach/index.html"].map((p) => new URL(p, import.meta.url));
  test.skipIf(!pages.every((p) => existsSync(p)))("follow COACH_LIGHT_THEME_AVAILABLE", () => {
    for (const page of pages) {
      const html = readFileSync(page, "utf8");
      const hasSwitch = html.includes('id="theme-toggle"');
      const hasScript = html.includes("mq-coach-theme");
      const darkRoot = /<html[^>]*data-theme="dark"/.test(html);
      if (COACH_LIGHT_THEME_AVAILABLE) {
        expect(hasSwitch).toBe(true);
        expect(hasScript).toBe(true);
      } else {
        expect(hasSwitch).toBe(false);
        expect(hasScript).toBe(false);
        expect(darkRoot).toBe(true);
        expect(html).toContain(`<meta name="theme-color" content="${COACH_THEME_COLOURS.dark}"`);
        expect(html).not.toContain('data-theme-shot="light"');
      }
    }
  });
});

test("the app pages never carry the coach theme", () => {
  const home = new URL("../../dist/index.html", import.meta.url);
  if (!existsSync(home)) return;
  expect(readFileSync(home, "utf8")).not.toMatch(/<html[^>]*data-theme/);
});
