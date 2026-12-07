import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/ui";

export type ScreenshotId =
  | "home"
  | "plan"
  | "workout"
  | "progression"
  | "stats"
  | "measurements"
  | "friends"
  | "workoutOverview"
  | "coachPlan"
  | "phoneSharing";

// File name per screenshot, without extension. English captures sit in assets/screenshots/; a capture of the
// app in another language goes in assets/screenshots/<locale>/ with the same name, and replaces the English one there.
const FILES: Record<ScreenshotId, string> = {
  home: "home",
  plan: "plan",
  workout: "workout",
  progression: "progression",
  stats: "stats",
  measurements: "measurements",
  friends: "friend-profile",
  workoutOverview: "workout-overview",
  coachPlan: "coach-plan",
  phoneSharing: "phone-sharing",
};

const images = import.meta.glob<ImageMetadata>("../assets/screenshots/**/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" });
const byPath = new Map<string, ImageMetadata>();
for (const [path, image] of Object.entries(images)) {
  byPath.set(path.replace("../assets/screenshots/", "").replace(/\.\w+$/, ""), image);
}

export function screenshot(id: ScreenshotId, locale: Locale): ImageMetadata {
  const image = byPath.get(`${locale}/${FILES[id]}`) ?? byPath.get(FILES[id]);
  if (!image) throw new Error(`Missing screenshot "${FILES[id]}" in src/assets/screenshots/`);
  return image;
}

/** The coach app element crops (plan 157), in assets/screenshots/coach-crops/: `<id>.light|dark.png` at 2x, plus `<id>.full.light|dark.webp`, the whole window for the lightbox. English only: the coach app has no other language. */
export type CoachCropId = "builder" | "block-weeks" | "session" | "suggestion" | "library";

export type CoachCrop = { light: ImageMetadata; dark: ImageMetadata; full: { light: ImageMetadata; dark: ImageMetadata } };

export function coachCrop(id: CoachCropId): CoachCrop {
  const get = (name: string) => {
    const image = byPath.get(`coach-crops/${name}`);
    if (!image) throw new Error(`Missing coach crop "${name}" in src/assets/screenshots/coach-crops/`);
    return image;
  };
  return {
    light: get(`${id}.light`),
    dark: get(`${id}.dark`),
    full: { light: get(`${id}.full.light`), dark: get(`${id}.full.dark`) },
  };
}
