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

describe.skipIf(!built)("built legal pages", () => {
  const read = (rel: string) => readFileSync(join(DIST, rel), "utf8");

  test("the imprint pair names each other as language alternates", () => {
    for (const rel of ["imprint/index.html", "de/impressum/index.html"]) {
      const html = read(rel);
      expect(html).toContain('hreflang="de" href="https://musclequest.app/de/impressum/"');
      expect(html).toContain('hreflang="en-GB" href="https://musclequest.app/imprint/"');
    }
  });

  test("the sitemap pairs all three legal page couples", () => {
    const sitemap = read("sitemap-0.xml");
    for (const [en, de] of [
      ["/imprint/", "/de/impressum/"],
      ["/privacy-policy/", "/de/datenschutz/"],
      ["/terms/", "/de/nutzungsbedingungen/"],
    ]) {
      for (const path of [en, de]) {
        const entry = sitemap.split("<url>").find((u) => u.includes(`<loc>https://musclequest.app${path}</loc>`));
        expect(entry, path).toBeDefined();
        expect(entry).toContain(`hreflang="en-GB" href="https://musclequest.app${en}"`);
        expect(entry).toContain(`hreflang="de" href="https://musclequest.app${de}"`);
      }
    }
  });

  test("the coach pages use the coach mailbox and link their logo to the coach page", () => {
    for (const [rel, home] of [["coach/index.html", "/coach/"], ["de/coach/index.html", "/de/coach/"]]) {
      const html = read(rel);
      // The organisation JSON-LD (script blocks) carries the site-wide support address; the visible page must not.
      const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
      expect(visible).toContain("coach@musclequest.app");
      expect(visible).not.toContain("support@");
      expect(html).toMatch(new RegExp(`<a[^>]*href="${home}"[^>]*>\\s*<img`));
    }
  });
});

if (!built) console.warn("legalLinks.test.ts skipped: run `npm run build` first, it reads dist/.");
