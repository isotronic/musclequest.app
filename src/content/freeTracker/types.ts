import type { FaqContent, HomeContent } from "../home/types";

/** The landing page for people searching for a free workout tracker with no ads (plan 162, Task 5). Every claim is
 * one the home page already makes (plan 159's claims table); the privacy, founder and download parts share its shape. */
export type FreeTrackerContent = {
  meta: { title: string; description: string };
  hero: { title: string; lede: string; platformNote: string };
  /** What "free" means here, point by point. */
  free: { title: string; points: { title: string; text: string }[] };
  founder: HomeContent["founder"];
  /** What you get, in a few lines. */
  features: { title: string; items: { title: string; text: string }[] };
  privacy: HomeContent["privacy"];
  faq: FaqContent;
  download: HomeContent["download"];
};
