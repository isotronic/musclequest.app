// The guide under each premade plan's tables (plan 162): how to progress, how long to run it, the plan to move on to,
// and swaps for barbell lifts. Written for the site, not synced, keyed by slug like intro.en.ts. Rep ranges and
// exercise names come from plans.json; swaps name only exercises the premade plans already use, so each has its
// German name in plans.json. For the owner to review.
//
// The app's rule, which every progress line follows (MuscleQuest repo):
// - shared/src/progressionEngine.ts: weight goes up by one step once the first two working sets reach the top of the
//   rep range and the session was rated easy or moderate; until then it suggests more reps. Rep-only exercises
//   (bodyweight) get rep targets, never weight.
// - Steps: 2.5 kg barbell, cable and machine, 2 kg dumbbell (utils/db/settings.ts defaults).
// - Suggestions are off until turned on (adaptive_progression_enabled default "0", utils/db/settings.ts).
import type { PlanGuide } from "./types";

const SUGGEST =
  "With weight suggestions turned on, MuscleQuest suggests that step once your first two working sets reach the top of the range and the session did not feel like your limit.";
const SUGGEST_REPS = "With weight suggestions turned on, MuscleQuest suggests the next rep target after each session.";

export const guides: Record<string, PlanGuide> = {
  "beginner-growth-3-days": {
    progress: `Every exercise has a rep range, from 6 to 8 on the deadlift to 10 to 12 on the third day. Keep the weight and add reps until your working sets reach the top of the range, then add the smallest step (2.5 kg on the barbell) and build back up from the bottom. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks, or for as long as the weights keep going up. When the main lifts stop moving for a few weeks in a row, or you have a fourth day to train, move on to a split.",
    next: "4-day-upper-lower-split",
    swaps: [
      "Squat: the Dumbbell Goblet Squat, or the Sled Leg Press if your gym has one.",
      "Bench press and bent over row: the Dumbbell Bench Press and the Dumbbell One Arm Bent-over Row.",
    ],
  },
  "classic-5x5": {
    progress: `Every lift is 5 reps: 5 sets on the squat, presses and rows, and 1 set on the deadlift. When you get all 5 reps on every set, add the smallest step next time (2.5 kg on the barbell). If you miss reps, keep the weight and try again. With weight suggestions turned on, MuscleQuest suggests that step once your first two sets reach 5 reps and the session did not feel like your limit.`,
    duration:
      "Run it for 8 to 12 weeks, as long as you can add weight most sessions. When you miss reps at the same weight several sessions running, the plan has done its job: move to a plan with rep ranges and more days.",
    next: "4-day-upper-lower-split",
    swaps: [
      "Squat: the Dumbbell Goblet Squat. Bench press: the Dumbbell Bench Press.",
      "Bent over row: the Dumbbell One Arm Bent-over Row. Deadlift: the Dumbbell Romanian Deadlift.",
    ],
  },
  "bodyweight-basics-3-days": {
    progress: `Each exercise has a rep range, such as 8 to 12 kneeling push-ups. Add a rep or two each week until you reach the top of the range on every set, then move to the harder version: push-ups from your toes, or the inverted row with straighter legs. ${SUGGEST_REPS}`,
    duration:
      "Run it for 6 to 8 weeks. When you reach the top of the ranges with good form on most exercises, move on to the harder bodyweight plan, which needs a pull-up bar and parallel bars.",
    next: "bodyweight-3-days",
  },
  "2-day-full-body": {
    progress: `The big lifts work in low ranges, 5 to 6 on the deadlift and 6 to 8 on the squat and bench press; the smaller ones go up to 12 to 15. Add reps until your working sets reach the top of the range, then add the smallest step: 2.5 kg on the barbell, 2 kg on dumbbells. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks. Two days is enough to keep getting stronger for a long time; when you can train a third day, the 3-day version gives each muscle more work.",
    next: "3-day-full-body",
    swaps: [
      "Squat: the Sled Leg Press. Bench press: the Dumbbell Bench Press.",
      "Romanian deadlift and deadlift: the Dumbbell Romanian Deadlift.",
    ],
  },
  "3-day-full-body": {
    progress: `The barbell lifts are heavy, 4 to 6 reps on the deadlift and 6 to 8 on the squat and bench press; the rest run 8 to 10 up to 12 to 15. Add reps until your working sets reach the top of the range, then add the smallest step: 2.5 kg on the barbell, cables and machines, 2 kg on dumbbells. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks. If the sessions start to run long or recovery between them slips, split the work over four shorter days.",
    next: "4-day-upper-lower-split",
    swaps: [
      "Bench press: the Dumbbell Bench Press. Squat: the Sled Leg Press.",
      "Bent over row: the Cable Seated Row. Deadlift: the Dumbbell Romanian Deadlift.",
    ],
  },
  "bodyweight-3-days": {
    progress: `Most exercises have a range, such as 5 to 8 pull-ups or 10 to 15 push-ups. Add reps week by week until you reach the top on every set, then make the move harder: slower reps, a pause at the bottom, or a harder version such as decline push-ups. ${SUGGEST_REPS}`,
    duration:
      "Run it for 8 to 12 weeks. When most sets reach the top of their range, more reps stop building much; to keep growing, add load with dumbbells.",
    next: "dumbbell-only-4-days",
  },
  "4-day-upper-lower-split": {
    progress: `The main lifts sit at 6 to 8 reps, the rest at 8 to 10 up to 12 to 15. Add reps until your working sets reach the top of the range, then add the smallest step: 2.5 kg on the barbell, cables and machines, 2 kg on dumbbells. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks. When you want more work for each muscle and can train a fifth day, move on to push, pull and legs.",
    next: "5-day-push-pull-legs",
    swaps: [
      "Bench press: the Dumbbell Bench Press. Bent over row: the Dumbbell One Arm Bent-over Row.",
      "Squat: the Sled Leg Press. Military press: the Dumbbell Seated Shoulder Press.",
    ],
  },
  "dumbbell-only-4-days": {
    progress: `Every exercise has a range, from 8 to 10 on the bench press and rows to 15 to 20 on calf raises. Add reps until your working sets reach the top of the range, then pick up the next dumbbells, usually 2 kg heavier. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks. When the heaviest dumbbells you have stop being heavy enough for the presses and leg work, a gym plan lets you keep adding weight.",
    next: "4-day-upper-lower-split",
  },
  "5-day-bro-split": {
    progress: `The first lift each day is the heaviest, from 4 to 6 reps on the deadlift to 8 to 10 on the barbell curl; the isolation work runs 10 to 12 up to 15 to 20. Add reps until your working sets reach the top of the range, then add the smallest step: 2.5 kg on the barbell, cables and machines, 2 kg on dumbbells. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks. Each muscle gets one hard day a week here; when you want to train each one twice, move to push, pull and legs.",
    next: "5-day-push-pull-legs",
    swaps: [
      "Bench press: the Dumbbell Bench Press. Bent over row: the Dumbbell One Arm Bent-over Row.",
      "Squat: the Sled Leg Press. Barbell curl: the Dumbbell Biceps Curl.",
    ],
  },
  "5-day-push-pull-legs": {
    progress: `The main lift of each day comes first, mostly 4 to 6 or 6 to 8 reps and up to 8 to 10 on the lighter days; the rest run 8 to 10 up to 12 to 15. Add reps until your working sets reach the top of the range, then add the smallest step: 2.5 kg on the barbell, cables and machines, 2 kg on dumbbells. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks. When you recover well across five days and want a second push, pull and legs round, move up to six days.",
    next: "6-day-push-pull-legs",
    swaps: [
      "Incline bench press: the Dumbbell Incline Bench Press. Squat: the Sled Leg Press.",
      "Bulgarian split squat: the Dumbbell Bulgarian Split Squat. Barbell curl: the Dumbbell Biceps Curl.",
    ],
  },
  "6-day-push-pull-legs": {
    progress: `The main lift of each day comes first, mostly 4 to 6 or 6 to 8 reps and up to 8 to 10 on the lighter days; the rest run 8 to 10 up to 12 to 15. Add reps until your working sets reach the top of the range, then add the smallest step: 2.5 kg on the barbell, cables and machines, 2 kg on dumbbells. ${SUGGEST}`,
    duration:
      "Run it for 8 to 12 weeks, then take an easier week with lighter weights before you start again from where you finished. This is the hardest premade plan; after a few rounds, the plan editor lets you build your own.",
    swaps: [
      "Bench press: the Dumbbell Bench Press. Bent over row: the Dumbbell One Arm Bent-over Row.",
      "Squat: the Sled Leg Press. Bulgarian split squat: the Dumbbell Bulgarian Split Squat.",
    ],
  },
};
