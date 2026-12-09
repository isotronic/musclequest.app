// One short introduction per premade plan, keyed by the plan's slug (scripts/lib/sync.ts makes the slug from the
// plan's name in the app). Written for the site, not synced: the facts under it (days, minutes, level, goal) and the
// workout tables come from the app. Every sentence is something the plan's data shows. For the owner to review.
// `equipment` replaces the app's one-word equipment label where that would mislead.
import type { PlanIntro } from "./types";

export const intros: Record<string, PlanIntro> = {
  "beginner-growth-3-days": {
    intro:
      "For beginners who want to build muscle with a barbell. Three full body days a week use the squat, bench press, deadlift, overhead press, rows and pull-ups, in sets of 6 to 12 reps.",
  },
  "classic-5x5": {
    intro:
      "The classic strength programme for beginners. Two short barbell workouts alternate across three days a week: 5 sets of 5 reps on the squat, presses and rows, and one heavy set of 5 on the deadlift.",
  },
  "bodyweight-basics-3-days": {
    intro:
      "For beginners training at home without equipment. Three short days build up push-ups, squats and rows, and a sturdy table is all you need for the rows.",
  },
  "2-day-full-body": {
    intro:
      "For a busy week when you can train twice. Each session covers the whole body with big compound lifts and a few accessories.",
  },
  "3-day-full-body": {
    intro:
      "For lifters ready for longer sessions who want to train the whole body three times a week. Each session pairs a few big barbell lifts with accessories, with a rest day in between.",
  },
  "bodyweight-3-days": {
    intro:
      "For lifters with some experience training at home. Three days a week cover push, legs and pull with harder bodyweight moves; the pull and dip days need a pull-up bar and parallel bars.",
    equipment: "Pull-up bar and parallel bars",
  },
  "4-day-upper-lower-split": {
    intro:
      "For lifters with some experience who want to get stronger in the big lifts. Four days a week alternate upper and lower body, so each half of the body is trained twice.",
  },
  "dumbbell-only-4-days": {
    intro:
      "For training at home or in the gym with only dumbbells. Four days a week cover chest and triceps, back and biceps, legs, then shoulders and arms; a bench helps on the pressing days.",
    equipment: "Dumbbells and a bench",
  },
  "5-day-bro-split": {
    intro:
      "For lifters with some experience who like to focus on one area a day. Five days a week cover chest, back, shoulders, arms and legs once each.",
  },
  "5-day-push-pull-legs": {
    intro:
      "For lifters with some experience who want to build muscle over five days. Push, pull and legs come first, then an upper and a lower day finish the week.",
  },
  "6-day-push-pull-legs": {
    intro:
      "For experienced lifters who can train six days a week. Push, pull and legs each come twice, with a different session the second time.",
  },
};
