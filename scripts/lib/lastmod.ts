// The sitemap's <lastmod> per page: the date of the last commit that touched the files the page is built from.
// Only content and the page's own view count, so a change to the shared layout does not mark every page as new.
import { execFileSync } from "node:child_process";

// `sources` may read the URL's match: a blog post is dated by its own Markdown file.
type Route = { pattern: RegExp; sources: string[] | ((m: RegExpExecArray) => string[]) };

const PLAN_COPY = ["src/content/plans.json", "src/content/plans"];

// English and German paths of each page (src/pages and src/pages/de).
const ROUTES: Route[] = [
  { pattern: /^\/(de\/)?$/, sources: ["src/views/HomePage.astro", "src/content/home"] },
  { pattern: /^\/(de\/)?coach\/$/, sources: ["src/views/CoachPage.astro", "src/content/coach"] },
  { pattern: /^\/(de\/)?help\/$/, sources: ["src/views/HelpPage.astro", "src/content/help.json"] },
  { pattern: /^\/(de\/)?changelog\/$/, sources: ["src/views/ChangelogPage.astro", "src/content/changelog.json"] },
  { pattern: /^\/(de\/)?delete-account\/$/, sources: ["src/views/DeleteAccountPage.astro"] },
  { pattern: /^\/(imprint|de\/impressum)\/$/, sources: ["src/views/ImprintPage.astro"] },
  {
    pattern: /^\/(privacy-policy|de\/datenschutz)\/$/,
    sources: ["src/views/PrivacyPage.astro", "src/content/privacy"],
  },
  { pattern: /^\/(terms|de\/nutzungsbedingungen)\/$/, sources: ["src/views/TermsPage.astro", "src/content/terms"] },
  { pattern: /^\/(free-workout-tracker|de\/kostenloser-trainingstracker)\/$/, sources: ["src/views/FreeTrackerPage.astro", "src/content/freeTracker", "src/content/home"] },
  { pattern: /^\/(de\/)?blog\/$/, sources: ["src/views/BlogIndexPage.astro", "src/content/blog"] },
  {
    pattern: /^\/(de\/)?blog\/([a-z0-9-]+)\/$/,
    sources: (m) => ["src/views/BlogPostPage.astro", `src/content/blog/${m[1] ? "de" : "en"}/${m[2]}.md`],
  },
  { pattern: /^\/(plans|de\/plaene)\/$/, sources: ["src/views/PlansIndexPage.astro", ...PLAN_COPY] },
  { pattern: /^\/(plans|de\/plaene)\/[a-z0-9-]+\/$/, sources: ["src/views/PlanPage.astro", ...PLAN_COPY] },
];

/** The repository paths a page is built from, or undefined for a URL this map does not know. */
export function sourcesFor(url: string): string[] | undefined {
  const { pathname } = new URL(url);
  for (const r of ROUTES) {
    const m = r.pattern.exec(pathname);
    if (m) return typeof r.sources === "function" ? r.sources(m) : r.sources;
  }
  return undefined;
}

let shallow: boolean | undefined;

/** The ISO date of the last commit touching any of the files. Undefined in a shallow clone, where every file would
 * carry the newest commit's date, and when git is missing or the files have no history. */
export function gitLastCommitDate(files: string[]): string | undefined {
  try {
    shallow ??= execFileSync("git", ["rev-parse", "--is-shallow-repository"], { encoding: "utf8" }).trim() === "true";
    if (shallow) return undefined;
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

export function lastmodFor(
  url: string,
  readDate: (files: string[]) => string | undefined = gitLastCommitDate
): string | undefined {
  const sources = sourcesFor(url);
  return sources ? readDate(sources) : undefined;
}
