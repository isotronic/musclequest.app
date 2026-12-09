import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";

// Reads the real token values from global.css (the @theme block, the coach light block and the
// coach dark block) and checks every text and background pair the site uses at WCAG AA, 4.5:1.
const css = readFileSync(new URL("./global.css", import.meta.url), "utf8");

function block(selector: string): Record<string, string> {
  // Anchored at the start of a line, so 'body[data-variant="coach"]' never matches inside the
  // dark block's 'html[data-theme="dark"] body[data-variant="coach"]'.
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`^${escaped} \\{`, "m").exec(css);
  if (!match) throw new Error(`global.css has no block "${selector}"`);
  const start = match.index;
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}

const theme = block("@theme");
const palettes = {
  dark: theme,
  "coach light": { ...theme, ...block('body[data-variant="coach"]') },
  "coach dark": { ...theme, ...block('html[data-theme="dark"] body[data-variant="coach"]') },
};
const scrimAlpha = Number(block(":root")["band-scrim-alpha"]);

function rgb(hex: string): [number, number, number] {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`not a #rrggbb colour: ${hex}`);
  const n = parseInt(m[1], 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}
function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
/** `top` at `alpha` over `bottom`, as one opaque colour. */
function over(top: string, alpha: number, bottom: string): string {
  const t = rgb(top);
  const b = rgb(bottom);
  return `#${t.map((v, i) => Math.round(v * alpha + b[i] * (1 - alpha)).toString(16).padStart(2, "0")).join("")}`;
}

describe.each(Object.entries(palettes))("%s palette", (_name, c) => {
  const pairs: [string, string, string][] = [
    ["text on bg", c["color-text"], c["color-bg"]],
    ["text on surface", c["color-text"], c["color-surface"]],
    ["text on surface-2", c["color-text"], c["color-surface-2"]],
    ["muted on bg", c["color-muted"], c["color-bg"]],
    ["muted on surface", c["color-muted"], c["color-surface"]],
    ["accent-text on bg", c["color-accent-text"], c["color-bg"]],
    ["accent-text on surface", c["color-accent-text"], c["color-surface"]],
    ["accent-text on accent/15 over bg (step numbers)", c["color-accent-text"], over(c["color-accent"], 0.15, c["color-bg"])],
    ["on-accent on accent (buttons, callout numbers)", c["color-on-accent"], c["color-accent"]],
    ["on-accent on accent-hover", c["color-on-accent"], c["color-accent-hover"]],
    ["bg on text (callout labels)", c["color-bg"], c["color-text"]],
  ];
  test.each(pairs)("%s is at least 4.5:1", (_pair, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("bands (the same in every theme)", () => {
  const worstPhoto = over(theme["color-scrim"], scrimAlpha, "#ffffff");
  const pairs: [string, string, string][] = [
    ["band-text on warm band", theme["color-band-text"], theme["color-band"]],
    ["band-muted on warm band", theme["color-band-muted"], theme["color-band"]],
    ["accent on warm band", theme["color-accent"], theme["color-band"]],
    ["on-accent on gold band", theme["color-on-accent"], theme["color-accent"]],
    ["on-accent-muted on gold band", theme["color-on-accent-muted"], theme["color-accent"]],
    ["band-text on a white photo under the scrim", theme["color-band-text"], worstPhoto],
    ["band-muted on a white photo under the scrim", theme["color-band-muted"], worstPhoto],
    ["accent on a white photo under the scrim", theme["color-accent"], worstPhoto],
  ];
  test.each(pairs)("%s is at least 4.5:1", (_pair, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("palette shape", () => {
  test("the coach dark palette is the app pages' palette", () => {
    const dark = block('html[data-theme="dark"] body[data-variant="coach"]');
    for (const [key, value] of Object.entries(dark)) expect([key, value]).toEqual([key, theme[key]]);
  });
  test("the coach light and dark blocks set the same tokens", () => {
    expect(Object.keys(block('body[data-variant="coach"]')).sort()).toEqual(
      Object.keys(block('html[data-theme="dark"] body[data-variant="coach"]')).sort(),
    );
  });
  test("the contrast helper matches known values", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrast("#ebaa39", "#ebaa39")).toBeCloseTo(1, 5);
  });
});
