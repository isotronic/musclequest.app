import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, test } from "vitest";
import { blogSitemapLinks } from "./blogFiles";

let dir = "";
afterEach(() => dir && rmSync(dir, { recursive: true, force: true }));
const write = (rel: string, front: string) => {
  mkdirSync(join(dir, rel, ".."), { recursive: true });
  writeFileSync(join(dir, rel), `---\ntitle: T\n${front}---\n\nBody\n`);
};

test("pairs posts only through translationOf, and gives an English-only post no alternates", () => {
  dir = mkdtempSync(join(tmpdir(), "mq-blog-"));
  write("en/picking-a-split.md", "");
  write("de/split-waehlen.md", "translationOf: picking-a-split\n");
  write("en/double-progression.md", "");
  write("de/double-progression.md", ""); // same slug, not a translation
  write("en/deloads.md", "draft: true\n");
  write("de/deloads-de.md", 'translationOf: "deloads"\n'); // its English post is a draft
  const links = blogSitemapLinks(dir);
  const S = "https://musclequest.app";
  const pair = [
    { url: `${S}/blog/picking-a-split/`, lang: "en-GB" },
    { url: `${S}/de/blog/split-waehlen/`, lang: "de" },
  ];
  expect(links.get(`${S}/blog/picking-a-split/`)).toEqual(pair);
  expect(links.get(`${S}/de/blog/split-waehlen/`)).toEqual(pair);
  expect(links.get(`${S}/blog/double-progression/`)).toEqual([]);
  expect(links.get(`${S}/de/blog/double-progression/`)).toEqual([]);
  expect(links.get(`${S}/de/blog/deloads-de/`)).toEqual([]);
  expect(links.has(`${S}/blog/deloads/`)).toBe(false);
});

test("reads front matter with Windows line endings and trailing comments", () => {
  dir = mkdtempSync(join(tmpdir(), "mq-blog-"));
  mkdirSync(join(dir, "en"), { recursive: true });
  writeFileSync(join(dir, "en", "crlf-draft.md"), "---\r\ntitle: T\r\ndraft: true # until the owner reads it\r\n---\r\n\r\nBody\r\n");
  mkdirSync(join(dir, "de"), { recursive: true });
  writeFileSync(join(dir, "de", "x.md"), "---\r\ntitle: T\r\ntranslationOf: crlf-draft # pair\r\n---\r\n");
  const links = blogSitemapLinks(dir);
  expect(links.has("https://musclequest.app/blog/crlf-draft/")).toBe(false);
  expect(links.get("https://musclequest.app/de/blog/x/")).toEqual([]);
});
