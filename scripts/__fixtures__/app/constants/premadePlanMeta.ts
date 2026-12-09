import { msg } from "@lingui/core/macro";

export const PREMADE_PLAN_META: Record<number, any> = {
  2: {
    description: msg`For lifters with some experience.`,
    level: "intermediate",
    goal: "strength",
    daysPerWeek: 4,
    sessionMinutes: 60,
    equipment: "gym",
  },
  9: {
    description: msg`The classic strength programme for beginners.`,
    level: "beginner",
    goal: "strength",
    daysPerWeek: 3,
    sessionMinutes: 55,
    equipment: "gym",
  },
};
