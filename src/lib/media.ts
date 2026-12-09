// Exercise demo animations, served from the app's public media bucket. The app builds the same URL from the library's
// animated_url path (MuscleQuest constants/media.ts, EXPO_PUBLIC_MEDIA_BASE_URL in .env.example).
export const MEDIA_BASE_URL = "https://media.musclequest.app";

export function exerciseAnimationUrl(path: string): string {
  return `${MEDIA_BASE_URL}/${path.replace(/^\/+/, "")}`;
}

/** The demo URL for a plan row, or null when the library has no animation for the exercise (no link then). */
export function demoLinkFor(exercise: { animation?: string | undefined }): string | null {
  return exercise.animation ? exerciseAnimationUrl(exercise.animation) : null;
}
