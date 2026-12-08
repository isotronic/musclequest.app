import { describe, expect, test } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = join(process.cwd(), "dist");
const built = existsSync(DIST);
if (!built) console.warn("metaLimits.test: dist/ is missing, the built-page checks are skipped. Run `npm run build` first.");

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? htmlFiles(p) : f.endsWith(".html") ? [p] : [];
  });
}

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

type Page = { rel: string; html: string; title: string; description: string };

function indexablePages(): Page[] {
  return htmlFiles(DIST)
    .map((file) => ({ rel: relative(DIST, file), html: readFileSync(file, "utf8") }))
    .filter(({ html }) => !/<meta[^>]+name="robots"[^>]+noindex/i.test(html))
    // Redirect stubs and the 404 pages are not indexable pages.
    .filter(({ rel }) => !/(^|\/)404(\/index)?\.html$/.test(rel))
    .map(({ rel, html }) => ({
      rel,
      html,
      title: decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ""),
      description: decode(html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? ""),
    }));
}

describe.skipIf(!built)("built pages: title and description limits", () => {
  const pages = built ? indexablePages() : [];

  test("there are indexable pages to check", () => {
    expect(pages.length).toBeGreaterThan(10);
  });

  test("every title is 1 to 60 characters", () => {
    const bad = pages.filter((p) => p.title.length < 1 || p.title.length > 60).map((p) => `${p.rel}: ${p.title.length} "${p.title}"`);
    expect(bad).toEqual([]);
  });

  test("every description is 70 to 160 characters", () => {
    const bad = pages.filter((p) => p.description.length < 70 || p.description.length > 160).map((p) => `${p.rel}: ${p.description.length} "${p.description}"`);
    expect(bad).toEqual([]);
  });
});

describe.skipIf(!built)("built pages: sitemap and hreflang", () => {
  test("every indexable page is in the sitemap", () => {
    const sitemap = readFileSync(join(DIST, "sitemap-0.xml"), "utf8");
    const missing = indexablePages()
      .map((p) => p.rel.replace(/index\.html$/, ""))
      .map((rel) => `https://musclequest.app/${rel}`)
      .filter((url) => !sitemap.includes(`<loc>${url}</loc>`));
    expect(missing).toEqual([]);
  });

  test("the plan pages pair English and German in the sitemap", () => {
    const sitemap = readFileSync(join(DIST, "sitemap-0.xml"), "utf8");
    expect(sitemap).toContain('hreflang="de" href="https://musclequest.app/de/plaene/"');
    expect(sitemap).toContain('hreflang="en-GB" href="https://musclequest.app/plans/"');
  });
});
