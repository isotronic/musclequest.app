import en from "./en.json";
import de from "./de.json";

export const LOCALES = ["en", "de", "es", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export type UiKey = keyof typeof en;

/** Locales the site has pages for. es and fr follow later. */
export const SITE_LOCALES = ["en", "de"] as const satisfies readonly Locale[];
export type SiteLocale = (typeof SITE_LOCALES)[number];

const dictionaries: Partial<Record<Locale, Record<UiKey, string>>> = { en, de: de satisfies Record<UiKey, string> };

export function t(locale: Locale, key: UiKey): string {
  return dictionaries[locale]?.[key] ?? en[key];
}

export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/")) throw new Error(`localePath expects an absolute path, got "${path}"`);
  const [beforeHash, hash] = path.split("#") as [string, string | undefined];
  const [pathname, query] = beforeHash.split("?") as [string, string | undefined];
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const prefixed = locale === DEFAULT_LOCALE ? withSlash : `/${locale}${withSlash === "/" ? "/" : withSlash}`;
  return `${prefixed}${query === undefined ? "" : `?${query}`}${hash === undefined ? "" : `#${hash}`}`;
}

const HTML_LANG: Record<Locale, string> = { en: "en-GB", de: "de", es: "es", fr: "fr" };
export function htmlLang(locale: Locale): string {
  return HTML_LANG[locale];
}

const OG_LOCALE: Record<Locale, string> = { en: "en_GB", de: "de_DE", es: "es_ES", fr: "fr_FR" };
export function ogLocale(locale: Locale): string {
  return OG_LOCALE[locale];
}

/** Each language's name in that language, for the language switcher. */
export const LOCALE_NAMES: Record<Locale, string> = { en: "English", de: "Deutsch", es: "Español", fr: "Français" };

/** The legal notice has a different slug per language, so it can't go through localePath. */
export const IMPRINT_PATHS: Record<SiteLocale, string> = { en: "/imprint/", de: "/de/impressum/" };
export function imprintPath(locale: Locale): string {
  return IMPRINT_PATHS[locale as SiteLocale] ?? IMPRINT_PATHS.en;
}

/** The privacy policy also has a German slug of its own. */
export const PRIVACY_PATHS: Record<SiteLocale, string> = { en: "/privacy-policy/", de: "/de/datenschutz/" };
export function privacyPath(locale: Locale): string {
  return PRIVACY_PATHS[locale as SiteLocale] ?? PRIVACY_PATHS.en;
}

/** The terms of use too. */
export const TERMS_PATHS: Record<SiteLocale, string> = { en: "/terms/", de: "/de/nutzungsbedingungen/" };
export function termsPath(locale: Locale): string {
  return TERMS_PATHS[locale as SiteLocale] ?? TERMS_PATHS.en;
}

/** The premade plan pages have a German folder name of their own: /plans/<slug>/ and /de/plaene/<slug>/. */
export const PLANS_PATHS: Record<SiteLocale, string> = { en: "/plans/", de: "/de/plaene/" };
export function plansPath(locale: Locale): string {
  return PLANS_PATHS[locale as SiteLocale] ?? PLANS_PATHS.en;
}
export function planPath(locale: Locale, slug: string): string {
  return `${plansPath(locale)}${slug}/`;
}

/** The blog index: /blog/ and /de/blog/ (plan 162). */
export function blogPath(locale: Locale): string {
  return localePath(locale === "de" ? "de" : "en", "/blog/");
}
