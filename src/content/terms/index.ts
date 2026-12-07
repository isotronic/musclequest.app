import type { SiteLocale } from "../../i18n/ui";
import type { TermsContent } from "./types";
import { terms as en } from "./en";
import { terms as de } from "./de";

const contents: Record<SiteLocale, TermsContent> = { en, de };

export function termsContent(locale: SiteLocale): TermsContent {
  return contents[locale];
}
