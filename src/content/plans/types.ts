export type PlanIntro = {
  /** Who the plan is for and how it runs: one or two sentences. */
  intro: string;
  /** Replaces the app's one-word equipment label (Gym, Dumbbells, No equipment) where that would mislead. */
  equipment?: string;
};

/** The guide under a plan page's tables (plan 162): how to progress, how long to run it, and swaps for the barbell. */
export type PlanGuide = {
  /** The progression rule in plain words, with this plan's rep ranges. */
  progress: string;
  /** How long to run it and when to move on. */
  duration: string;
  /** The slug of the plan to move on to, shown as a link under `duration`. None for the hardest plan. */
  next?: string;
  /** One or two swaps for barbell lifts, only on plans that use a barbell. Names from the library, as in plans.json. */
  swaps?: string[];
};
