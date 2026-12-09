import type { SiteLocale } from "../../i18n/ui";

// The coach plans and their launch prices (spec 17). Monthly prices are what the trainer pays, tax included
// once billing starts (the copy says "the full amount you pay", not "including VAT", until VAT registration is settled); yearly is ten
// months, and the founding price (pilot trainers, pilot terms v2) is half of either.

export type PlanId = "free" | "coach15" | "coach30" | "coach60";
export type Currency = "GBP" | "EUR";
export type PricePlan = { id: PlanId; clients: number; monthly: Record<Currency, number> | null };

export const PRICE_PLANS: readonly PricePlan[] = [
  { id: "free", clients: 5, monthly: null },
  { id: "coach15", clients: 15, monthly: { GBP: 12, EUR: 14 } },
  { id: "coach30", clients: 30, monthly: { GBP: 22, EUR: 26 } },
  { id: "coach60", clients: 60, monthly: { GBP: 39, EUR: 45 } },
];

export const LARGEST_PLAN_CLIENTS = 60;

const MONTHS_PER_YEAR_PAID = 10;

/** English pages show pounds, German pages euros. */
export function currencyFor(locale: SiteLocale): Currency {
  return locale === "de" ? "EUR" : "GBP";
}

export function monthlyPrice(plan: PricePlan, locale: SiteLocale): number | null {
  return plan.monthly ? plan.monthly[currencyFor(locale)] : null;
}

export function yearlyPrice(plan: PricePlan, locale: SiteLocale): number | null {
  const monthly = monthlyPrice(plan, locale);
  return monthly === null ? null : monthly * MONTHS_PER_YEAR_PAID;
}

export function foundingMonthly(plan: PricePlan, locale: SiteLocale): number | null {
  const monthly = monthlyPrice(plan, locale);
  return monthly === null ? null : monthly / 2;
}

export function foundingYearly(plan: PricePlan, locale: SiteLocale): number | null {
  const yearly = yearlyPrice(plan, locale);
  return yearly === null ? null : yearly / 2;
}

/** "£12", "£19.50", "7 €", "22,50 €": whole amounts without decimals. */
export function formatPrice(amount: number, locale: SiteLocale): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", {
    style: "currency",
    currency: currencyFor(locale),
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

/** The cheapest paid plan's founding monthly price: the "from" in the founding offer. */
export function lowestFoundingMonthly(locale: SiteLocale): number {
  const prices = PRICE_PLANS.map((p) => foundingMonthly(p, locale)).filter((p): p is number => p !== null);
  return Math.min(...prices);
}
