import type { SiteLocale } from "../../i18n/ui";
import type { FreeTrackerContent } from "./types";
import { freeTracker as en } from "./en";
import { freeTracker as de } from "./de";

const pages: Record<SiteLocale, FreeTrackerContent> = { en, de };

export function getFreeTracker(locale: SiteLocale): FreeTrackerContent {
  return pages[locale];
}

/** /free-workout-tracker/ and /de/kostenloser-trainingstracker/: a German slug of its own, as the legal pages have. */
export const FREE_TRACKER_PATHS: Record<SiteLocale, string> = {
  en: "/free-workout-tracker/",
  de: "/de/kostenloser-trainingstracker/",
};
