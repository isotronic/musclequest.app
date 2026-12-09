// An example week for a plan page's "Your week" strip, Monday first. Any spread with rest days works; the page
// says "for example". One rule for every days-per-week count the premade plans use (2 to 6).
export type WeekDay = "train" | "rest";

const TRAINING_DAYS: Record<number, number[]> = {
  2: [0, 3], // Mon, Thu
  3: [0, 2, 4], // Mon, Wed, Fri
  4: [0, 1, 3, 4], // Mon, Tue, Thu, Fri
  5: [0, 1, 2, 4, 5], // Mon, Tue, Wed, Fri, Sat
  6: [0, 1, 2, 3, 4, 5], // Mon to Sat
};

export function weekLayout(daysPerWeek: number): WeekDay[] {
  const days = TRAINING_DAYS[daysPerWeek];
  if (!days) throw new Error(`No example week for ${daysPerWeek} days a week (src/lib/planWeek.ts)`);
  return Array.from({ length: 7 }, (_, i) => (days.includes(i) ? "train" : "rest"));
}

/** The week with a workout name on each training day, in the plan's order, starting again when the plan has
 * fewer workouts than training days (Classic 5x5: A, B, A); null on rest days. */
export function weekWithWorkouts(daysPerWeek: number, workoutNames: string[]): (string | null)[] {
  let next = 0;
  return weekLayout(daysPerWeek).map((d) => (d === "train" ? workoutNames[next++ % workoutNames.length]! : null));
}
