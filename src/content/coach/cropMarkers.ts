import type { CoachCropId } from "../../data/screenshots";

// Where each feature crop's callout markers sit, in percent of the crop (both locales and themes
// share them, since the coach app is English and the light and dark crops are the same size).
// The labels are in en.ts / de.ts, in the same order. Placed on empty space next to what they
// point at, so a marker never hides the text it explains; a marker near the right edge opens left.
export const COACH_CROP_MARKERS: Record<CoachCropId, { x: number; y: number; side?: "left" | "right" }[]> = {
  builder: [],
  "block-weeks": [
    { x: 97, y: 14, side: "left" },
    { x: 32, y: 35, side: "left" },
    { x: 48, y: 45 },
  ],
  session: [
    { x: 40, y: 24 },
    { x: 47, y: 90 },
    { x: 77, y: 96 },
  ],
  suggestion: [
    { x: 15, y: 35 },
    { x: 55, y: 53 },
    { x: 29, y: 78 },
  ],
  library: [
    { x: 13, y: 29 },
    { x: 29.5, y: 57 },
  ],
};
