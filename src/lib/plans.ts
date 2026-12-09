import { z } from "zod";
import plansJson from "../content/plans.json";
import { intros as introsEn } from "../content/plans/intro.en";
import { intros as introsDe } from "../content/plans/intro.de";
import { guides as guidesEn } from "../content/plans/guide.en";
import { guides as guidesDe } from "../content/plans/guide.de";
import type { PlanGuide, PlanIntro } from "../content/plans/types";
import { t, type SiteLocale } from "../i18n/ui";

const localized = z.object({ en: z.string().min(1), de: z.string().min(1) });
const planSchema = z.object({
  appPlanId: z.number().int(),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: localized,
  level: z.enum(["beginner", "intermediate", "advanced"]),
  goal: z.enum(["strength", "muscle", "general"]),
  equipment: z.enum(["none", "dumbbells", "gym"]),
  daysPerWeek: z.number().int().positive(),
  sessionMinutes: z.number().int().positive(),
  workouts: z
    .array(
      z.object({
        name: localized,
        exercises: z
          .array(
            z.object({
              name: localized,
              warmupSets: z.number().int().min(0),
              workingSets: z.number().int().positive(),
              reps: z.string().regex(/^\d+(–\d+)?$/),
              restSeconds: z.number().int().min(0),
              animation: z.string().startsWith("/").optional(),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});
const plansSchema = z.object({ plans: z.array(planSchema).min(1) });

export type PlanData = z.infer<typeof planSchema>;

export function parsePlans(data: unknown): PlanData[] {
  const { plans } = plansSchema.parse(data);
  const slugs = new Set<string>();
  for (const p of plans) {
    if (slugs.has(p.slug)) throw new Error(`Duplicate plan slug "${p.slug}"`);
    slugs.add(p.slug);
  }
  return plans;
}

const plans = parsePlans(plansJson);
const INTROS: Record<SiteLocale, Record<string, PlanIntro>> = { en: introsEn, de: introsDe };

export function allPlans(): PlanData[] {
  return plans;
}

export function planBySlug(slug: string): PlanData {
  const plan = plans.find((p) => p.slug === slug);
  if (!plan) throw new Error(`No premade plan "${slug}"`);
  return plan;
}

export function introFor(locale: SiteLocale, slug: string): PlanIntro {
  const intro = INTROS[locale][slug];
  if (!intro) throw new Error(`No ${locale} intro for plan "${slug}" (src/content/plans/intro.${locale}.ts)`);
  return intro;
}

const GUIDES: Record<SiteLocale, Record<string, PlanGuide>> = { en: guidesEn, de: guidesDe };

export function guideFor(locale: SiteLocale, slug: string): PlanGuide {
  const guide = GUIDES[locale][slug];
  if (!guide) throw new Error(`No ${locale} guide for plan "${slug}" (src/content/plans/guide.${locale}.ts)`);
  return guide;
}

/** Whether any exercise in the plan is a barbell lift (the library names them "Barbell ..."). EZ-bar curls are not. */
export function usesBarbell(plan: PlanData): boolean {
  return plan.workouts.some((w) => w.exercises.some((e) => /\bBarbell\b/.test(e.name.en)));
}

/** "3 × 8–10" */
export function setsTimesReps(e: { workingSets: number; reps: string }): string {
  return `${e.workingSets} × ${e.reps}`;
}

/** 150 -> "2 min 30 s" (German: "2 Min. 30 Sek."); 0 -> "0 s". */
export function formatRest(seconds: number, locale: SiteLocale): string {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  const parts = [
    ...(min > 0 ? [t(locale, "plans.rest.min").replace("{n}", String(min))] : []),
    ...(sec > 0 || min === 0 ? [t(locale, "plans.rest.sec").replace("{n}", String(sec))] : []),
  ];
  return parts.join(" ");
}

const MAX_TITLE = 60;

export function planMetaTitle(plan: PlanData, locale: SiteLocale): string {
  const name = plan.name[locale];
  // The most descriptive wording that fits; the plan's name alone always does.
  for (const key of ["plans.metaTitle.plan", "plans.metaTitle.planShort", "plans.metaTitle.nameOnly"] as const) {
    const title = t(locale, key).replace("{name}", name);
    if (title.length <= MAX_TITLE) return title;
  }
  throw new Error(`The name of plan "${plan.slug}" is too long for a ${MAX_TITLE} character title`);
}

export function planMetaDescription(plan: PlanData, locale: SiteLocale): string {
  return t(locale, "plans.metaDescription.plan")
    .replace("{name}", plan.name[locale])
    .replace("{days}", String(plan.daysPerWeek))
    .replace("{minutes}", String(plan.sessionMinutes));
}

export function equipmentLabel(plan: PlanData, locale: SiteLocale): string {
  return introFor(locale, plan.slug).equipment ?? t(locale, `plans.equipment.${plan.equipment}`);
}

export function plansIndexIntro(locale: SiteLocale): string {
  return t(locale, "plans.intro").replace("{n}", String(plans.length));
}
export function plansIndexDescription(locale: SiteLocale): string {
  return t(locale, "plans.metaDescription").replace("{n}", String(plans.length));
}
