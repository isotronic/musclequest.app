import type { LoopId } from "../content/home/types";

// The video files in public/media/, under versioned names: /media/* is cached for a year as
// immutable (public/_headers), so a changed file must ship under a new version (v2 to v3), never
// under the same name. The capture scripts (scripts/capture/) write unversioned names: rename
// their output to the next version and change it here.
export const LOOP_IDS = ["log-set", "pr-chart"] as const satisfies readonly LoopId[];
const LOOP_VERSION: Record<LoopId, string> = { "log-set": "v2", "pr-chart": "v2" };

/** The home page's phone loop for a language: German pages get the German capture (public/media/de/). */
export function loopMedia(lang: "en" | "de", id: LoopId): { webm: string; mp4: string } {
  const base = `${lang === "de" ? "/media/de" : "/media"}/${id}.${LOOP_VERSION[id]}`;
  return { webm: `${base}.webm`, mp4: `${base}.mp4` };
}

/** The coach page's demo video and its English captions. */
export const COACH_DEMO = {
  webm: "/media/coach-demo.v2.webm",
  mp4: "/media/coach-demo.v2.mp4",
  track: { src: "/media/coach-demo.v2.en.vtt", srclang: "en", label: "English" },
} as const;
