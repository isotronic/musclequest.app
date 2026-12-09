import type { SiteLocale } from "../i18n/ui";

// The German banner on the English coach page (MKT-11, plan 160): a visitor whose browser puts
// German first is offered the German page once, never redirected. A language picked in the footer
// or in the banner (or the banner closed) is stored under this key and ends the offer.
export const LANGUAGE_CHOICE_KEY = "mq-lang";

/** Whether to offer the German page: English page, German as the browser's first language, no choice stored. */
export function shouldOfferGerman(pageLocale: SiteLocale, languages: readonly string[], storedChoice: string | null): boolean {
  const first = languages[0]?.toLowerCase().split("-")[0];
  return pageLocale === "en" && storedChoice === null && first === "de";
}
