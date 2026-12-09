import { expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Plan 161: the stat numerals and the progress chain's colours live in global.css.
const css = readFileSync(join(__dirname, "global.css"), "utf8");

test("the stat type tokens and the chain colours exist", () => {
  expect(css).toContain("--text-stat: clamp(2.5rem, 2rem + 2vw, 3.5rem);");
  expect(css).toContain("--text-stat--line-height: 1;");
  expect(css).toContain("--color-chain: var(--color-accent);");
  expect(css).toContain("--color-chain-empty: var(--color-surface-2);");
});

test(".stat sets tabular figures and the bold weight", () => {
  const block = css.match(/@utility stat \{([^}]*)\}/)?.[1] ?? "";
  expect(block).toMatch(/font-variant-numeric:\s*tabular-nums/);
  expect(block).toMatch(/font-weight:\s*(700|var\(--font-weight-bold\))/);
});
