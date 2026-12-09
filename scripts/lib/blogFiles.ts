// The blog's hreflang pairs for the sitemap (astro.config.mjs), read from the Markdown front matter, since the config
// cannot use astro:content. Same rule as src/lib/blog.ts: a German post pairs with the English post named in its
// `translationOf`, never by a shared slug; drafts are not built, so they pair with nothing.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://musclequest.app";
type Link = { url: string; lang: string };
type File = { locale: "en" | "de"; slug: string; translationOf?: string; draft: boolean };

function field(front: string, name: string): string | undefined {
  return new RegExp(`^${name}:\\s*["']?([^"'#\\n]+?)["']?\\s*(?:#.*)?$`, "m").exec(front)?.[1];
}

function readPosts(dir: string): File[] {
  return (["en", "de"] as const).flatMap((locale) => {
    const folder = join(dir, locale);
    if (!existsSync(folder)) return [];
    return readdirSync(folder)
      .filter((f) => f.endsWith(".md"))
      .map((f) => {
        const front = /^---\n([\s\S]*?)\n---/.exec(readFileSync(join(folder, f), "utf8").replace(/\r\n/g, "\n"))?.[1] ?? "";
        return {
          locale,
          slug: f.replace(/\.md$/, ""),
          translationOf: field(front, "translationOf"),
          draft: field(front, "draft")?.toLowerCase() === "true",
        };
      });
  });
}

const url = (p: File) => `${SITE}${p.locale === "de" ? "/de" : ""}/blog/${p.slug}/`;

/** Every built post's URL with its alternates: the pair when translated, else none. */
export function blogSitemapLinks(dir: string): Map<string, Link[]> {
  const posts = readPosts(dir).filter((p) => !p.draft);
  const links = new Map<string, Link[]>(posts.map((p) => [url(p), []]));
  for (const de of posts.filter((p) => p.locale === "de" && p.translationOf)) {
    const en = posts.find((p) => p.locale === "en" && p.slug === de.translationOf);
    if (!en) continue;
    const pair = [
      { url: url(en), lang: "en-GB" },
      { url: url(de), lang: "de" },
    ];
    links.set(url(en), pair);
    links.set(url(de), pair);
  }
  return links;
}
