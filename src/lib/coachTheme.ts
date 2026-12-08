/**
 * The coach page's light mode is held back (owner decision 2026-12-08): while false the coach page
 * is always dark, with no switch in the header, no theme head script and only the dark crops.
 * The light palette, the light crops and the switch code stay in the repo; true brings them back.
 */
export const COACH_LIGHT_THEME_AVAILABLE = false;

/** The coach page's theme switch (plan 157, D1): light by default, dark when picked in the header. Only live while COACH_LIGHT_THEME_AVAILABLE. */
export type CoachTheme = "light" | "dark";

/** The localStorage key holding the visitor's pick. Only "dark" is ever acted on. */
export const COACH_THEME_KEY = "mq-coach-theme";

/** The browser chrome colour per theme: the coach canvas in global.css. */
export const COACH_THEME_COLOURS: Record<CoachTheme, string> = { light: "#f4f4f6", dark: "#22222d" };

/** The stored value as a theme; anything but "dark" (missing, old, garbage) is light. */
export function storedCoachTheme(value: string | null | undefined): CoachTheme {
  return value === "dark" ? "dark" : "light";
}
