import type { ScreenshotId } from "../../data/screenshots";

/** A titled list of questions; the home and coach pages share the shape and the `Faq` component. */
export type FaqContent = { title: string; items: { question: string; answer: string; link?: { label: string; href: string } }[] };

/** The phone loops in public/media/ (and public/media/de/), with their posters in src/assets/media/. */
export type LoopId = "log-set" | "pr-chart";

/** A bento tile: the large one carries a screenshot that bleeds off the tile's bottom edge. */
export type BentoTileContent = { id: string; title: string; text: string; size: "small" | "large"; /** A page the tile links to; "/plans/" resolves to the language's plan index. */ href?: string; /** Visible link text at the end of a tile with `href` (UI-H8); the whole tile stays the link. */ cta?: string; /** A text link at the tile's end, for a tile that is not itself a link (the coaching tile to /coach/). */ link?: { label: string; href: string }; screenshot?: ScreenshotId; screenshotAlt?: string };

export type HomeContent = {
  meta: { title: string; description: string };
  /** `platformNote` sits under the Play badge (UI-H9). */
  hero: {
    titleLead: string;
    titleAccent: string;
    lede: string;
    platformNote: string;
    screenshotAlt: string;
    /** The week the home screenshot shows, as a stat beside a progress chain (plan 161): numbers from the screenshot. */
    stat: { value: string; label: string; done: number; total: number };
  };
  /** The two big features with a loop. `loopText` is the loop's text equivalent, shown under it. */
  features: { intro: { title: string; text: string }; blocks: { id: string; title: string; text: string; bullets: string[]; loop: LoopId; loopText: string }[] };
  /** The third big feature, said as a statement on the warm band. */
  privacy: {
    title: string;
    statement: string;
    /** Literally true zeros, set as stat numerals above the points (plan 161). */
    stats: { value: string; label: string }[];
    items: { title: string; text: string }[];
  };
  /** "Why is it free?" beside the founder's photo (CPY-H8); `link` goes to the changelog. */
  founder: { title: string; text: string; link: string };
  /** Plans, Stats, Measurements, Friends, the trainer, then the small things. */
  more: { title: string; tiles: BentoTileContent[] };
  /** The photo band: one short statement over the photo. */
  photo: { title: string; text: string };
  faq: FaqContent;
  /** The closing card, with the weekly recap share image. */
  download: { title: string; text: string; imageAlt: string };
};
