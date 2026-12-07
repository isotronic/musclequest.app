import { describe, expect, test } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = join(process.cwd(), "dist");
const built = existsSync(DIST);

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? htmlFiles(p) : f.endsWith(".html") ? [p] : [];
  });
}

describe.skipIf(!built)("legal links in the built site", () => {
  test("every page links to the legal notice, in its own language", () => {
    const missing = htmlFiles(DIST).filter((file) => {
      const rel = relative(DIST, file);
      const html = readFileSync(file, "utf8");
      const german = rel.startsWith("de/") || rel.startsWith("de\\");
      return !html.includes(`href="${german ? "/de/impressum/" : "/imprint/"}"`);
    });
    expect(missing).toEqual([]);
  });
});

if (!built) console.warn("legalLinks.test.ts skipped: run `npm run build` first, it reads dist/.");
