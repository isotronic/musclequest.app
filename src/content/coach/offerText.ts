import type { SiteLocale } from "../../i18n/ui";
import { formatPrice, lowestFoundingMonthly } from "./pricing";

/** The founding offer with `{price}` filled in: the cheapest founding monthly price in the page's currency. */
export function offerText(text: string, locale: SiteLocale): string {
  return text.replaceAll("{price}", formatPrice(lowestFoundingMonthly(locale), locale));
}
