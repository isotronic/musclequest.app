// The blog (plan 162, Task 6): Markdown posts in src/content/blog/en/ and src/content/blog/de/, one file per post, the
// file name is the slug. A German post that translates an English one names it in `translationOf`; posts pair only
// that way, never by a shared slug. Drafts are built only by `astro dev`.
import { blogPath, type SiteLocale } from "../i18n/ui";

export type PostData = {
  title: string;
  description: string;
  date: Date;
  updated?: Date | undefined;
  translationOf?: string | undefined;
  draft?: boolean | undefined;
};
export type Post = { id: string; data: PostData };

export function postLocale(post: Post): SiteLocale {
  const folder = post.id.split("/")[0];
  if (folder === "en" || folder === "de") return folder;
  throw new Error(`Blog post "${post.id}" must sit in src/content/blog/en/ or de/`);
}

export function postSlug(post: Post): string {
  return post.id.split("/").slice(1).join("/");
}

export function blogIndexPath(locale: SiteLocale): string {
  return blogPath(locale);
}

export function postPath(post: Post): string {
  return `${blogPath(postLocale(post))}${postSlug(post)}/`;
}

export function isPublished(post: Post): boolean {
  return !post.data.draft;
}

/** The same post in the other language, through `translationOf`; none when it has no published translation. */
export function alternateFor(post: Post, posts: Post[]): Post | undefined {
  const locale = postLocale(post);
  const candidates = posts.filter((p) => isPublished(p) && postLocale(p) !== locale);
  return locale === "en"
    ? candidates.find((p) => p.data.translationOf === postSlug(post))
    : candidates.find((p) => post.data.translationOf !== undefined && postSlug(p) === post.data.translationOf);
}

/** A language's posts for its index, newest first; drafts only when asked (in dev). */
export function postsFor(locale: SiteLocale, posts: Post[], opts: { drafts?: boolean } = {}): Post[] {
  return posts
    .filter((p) => postLocale(p) === locale && (opts.drafts || isPublished(p)))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
