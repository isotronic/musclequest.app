// The blog's posts from the content collection, for pages and the footer. Drafts are shown only by `astro dev`.
import { getCollection } from "astro:content";
import { postsFor, type Post } from "./blog";
import type { SiteLocale } from "../i18n/ui";

export const SHOW_DRAFTS = import.meta.env.DEV;

export async function allPosts(): Promise<Post[]> {
  return (await getCollection("blog")).filter((p) => SHOW_DRAFTS || !p.data.draft);
}

export async function indexPosts(locale: SiteLocale): Promise<Post[]> {
  return postsFor(locale, await allPosts(), { drafts: SHOW_DRAFTS });
}
