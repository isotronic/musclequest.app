import { describe, expect, test } from "vitest";
import { alternateFor, blogIndexPath, isPublished, postLocale, postPath, postSlug, postsFor, type Post } from "./blog";

const post = (id: string, data: Partial<Post["data"]> = {}): Post => ({
  id,
  data: { title: id, description: "d", date: new Date("2026-12-01"), ...data },
});

const enOnly = post("en/double-progression");
const enSplit = post("en/picking-a-split", { date: new Date("2026-12-05") });
const deSplit = post("de/split-waehlen", { translationOf: "picking-a-split" });
const draft = post("en/deloads", { draft: true, date: new Date("2026-12-20") });
const all = [enOnly, enSplit, deSplit, draft];

describe("ids and paths", () => {
  test("the folder is the language, the file name the slug", () => {
    expect(postLocale(deSplit)).toBe("de");
    expect(postSlug(deSplit)).toBe("split-waehlen");
    expect(postPath(deSplit)).toBe("/de/blog/split-waehlen/");
    expect(postPath(enOnly)).toBe("/blog/double-progression/");
    expect(blogIndexPath("de")).toBe("/de/blog/");
  });
  test("a post outside en/ or de/ fails loudly", () => {
    expect(() => postLocale(post("fr/x"))).toThrow(/en\/ or de\//);
  });
});

describe("alternateFor", () => {
  test("a translated post links the other language both ways", () => {
    expect(alternateFor(enSplit, all)).toBe(deSplit);
    expect(alternateFor(deSplit, all)).toBe(enSplit);
  });
  test("a post without a translation has none", () => {
    expect(alternateFor(enOnly, all)).toBeUndefined();
  });
  test("a draft is never an alternate", () => {
    const deDraft = post("de/doppelte-progression", { translationOf: "double-progression", draft: true });
    expect(alternateFor(enOnly, [...all, deDraft])).toBeUndefined();
  });
  test("a German post with the same slug as an English one is not its translation", () => {
    const sameSlug = post("de/double-progression");
    expect(alternateFor(enOnly, [...all, sameSlug])).toBeUndefined();
  });
});

describe("postsFor", () => {
  test("drafts are left out of the index unless drafts are shown", () => {
    expect(isPublished(draft)).toBe(false);
    expect(postsFor("en", all).map((p) => p.id)).toEqual(["en/picking-a-split", "en/double-progression"]);
    expect(postsFor("en", all, { drafts: true })[0]).toBe(draft);
  });
  test("an English-only post has no German index entry", () => {
    expect(postsFor("de", all).map((p) => p.id)).toEqual(["de/split-waehlen"]);
  });
});
