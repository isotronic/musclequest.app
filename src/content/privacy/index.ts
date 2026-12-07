import type { SiteLocale } from "../../i18n/ui";
import type { PrivacyContent } from "./types";
import { privacy as en } from "./en";
import { privacy as de } from "./de";

const contents: Record<SiteLocale, PrivacyContent> = { en, de };

export function privacyContent(locale: SiteLocale): PrivacyContent {
  return contents[locale];
}
