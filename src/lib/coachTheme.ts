/** The coach page's theme switch (plan 157, D1): light by default, dark when picked in the header. */
export type CoachTheme = "light" | "dark";

/** The localStorage key holding the visitor's pick. Only "dark" is ever acted on. */
export const COACH_THEME_KEY = "mq-coach-theme";

/** The browser chrome colour per theme: the coach canvas in global.css. */
export const COACH_THEME_COLOURS: Record<CoachTheme, string> = { light: "#f4f4f6", dark: "#22222d" };

/** The stored value as a theme; anything but "dark" (missing, old, garbage) is light. */
export function storedCoachTheme(value: string | null | undefined): CoachTheme {
  return value === "dark" ? "dark" : "light";
}
