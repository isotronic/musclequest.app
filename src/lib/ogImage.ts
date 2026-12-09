import { existsSync } from "node:fs";
import { join } from "node:path";
import { allPlans } from "./plans";
import { coachContent } from "../content/coach";
import { getHome } from "../content/home";
import { t, type SiteLocale } from "../i18n/ui";

// The share image and its alt for a page, in the page's language (plan 161, SEO-03). The images
// are rendered by `scripts/og/render.mjs` into public/ and committed; a file that is not there
// (a plan added to plans.json and not rendered yet) falls back to the language's home image, so a
// page never points at a missing image.
export type OgPage = "home" | "coach" | { plan: string };

const exists = (src: string) => existsSync(join(process.cwd(), "public", src));
const suffix = (locale: SiteLocale) => (locale === "en" ? "" : `.${locale}`);

function home(locale: SiteLocale): { src: string; alt: string } {
  const h = getHome(locale).hero;
  const app = locale === "de" ? "Neben der Startseite der App." : "Beside the app's home screen.";
  return { src: `/og-image${suffix(locale)}.png`, alt: `MuscleQuest: ${h.titleLead.replace(/­/g, "")} ${h.titleAccent} ${app}` };
}

export function ogImageFor(page: OgPage, locale: SiteLocale): { src: string; alt: string } {
  if (page === "home") return home(locale);
  if (page === "coach") {
    const h = coachContent(locale).hero;
    const builder = locale === "de" ? "Neben dem Planeditor." : "Beside the plan builder.";
    return { src: `/og-coach${suffix(locale)}.png`, alt: `MuscleQuest Coach: ${h.titleLead} ${h.titleAccent} ${builder}` };
  }
  const plan = allPlans().find((p) => p.slug === page.plan);
  const src = `/og/plans/${page.plan}${suffix(locale)}.png`;
  if (!plan || !exists(src)) return home(locale);
  const days = t(locale, "plans.card.days").replace("{n}", String(plan.daysPerWeek));
  const level = t(locale, `plans.level.${plan.level}`);
  const label = locale === "de" ? "MuscleQuest-Plan" : "MuscleQuest plan";
  return { src, alt: `${label}: ${plan.name[locale]}, ${days}, ${level}` };
}
