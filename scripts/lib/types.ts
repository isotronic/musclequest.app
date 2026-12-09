export const LOCALES = ["en", "de", "es", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized = Record<Locale, string>;

export type HelpBody =
  | { type: "text"; text: Localized }
  | { type: "steps"; lead: Localized; steps: Localized[]; ordered: boolean };
export type HelpSection = { id: string; title: Localized; body: HelpBody };
export type HelpGroup = { id: string; title: Localized; sections: HelpSection[] };
export type HelpJson = { groups: HelpGroup[] };

export type ChangelogEntry = { version: number; message: Localized };
export type ChangelogRelease = { version: string; date: string; entries: ChangelogEntry[] };
export type ChangelogJson = { releases: ChangelogRelease[] };

/** A premade plan for the site's plan pages: English and German only, since the site has those two languages. */
export type PlanLocalized = { en: string; de: string };
export type PlanLevel = "beginner" | "intermediate" | "advanced";
export type PlanGoal = "strength" | "muscle" | "general";
export type PlanEquipment = "none" | "dumbbells" | "gym";
export type PlanExercise = {
  /** The library's name, and its German translation (exercise_translations); English where a row is missing. */
  name: PlanLocalized;
  warmupSets: number;
  workingSets: number;
  /** "8", or "8–10" for a range. */
  reps: string;
  /** The rest between working sets, in seconds (the most common one when sets differ). */
  restSeconds: number;
  /** The library's animation path ("/exercise-webp/x.webp"); absent when the library has none. */
  animation?: string;
};
export type PlanWorkout = { name: PlanLocalized; exercises: PlanExercise[] };
export type PlanRecord = {
  appPlanId: number;
  slug: string;
  name: PlanLocalized;
  level: PlanLevel;
  goal: PlanGoal;
  equipment: PlanEquipment;
  daysPerWeek: number;
  sessionMinutes: number;
  workouts: PlanWorkout[];
};
export type PlansJson = { plans: PlanRecord[] };

export class SyncError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SyncError";
  }
}
