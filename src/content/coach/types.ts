import type { CoachCropId, ScreenshotId } from "../../data/screenshots";
import type { FaqContent } from "../home/types";
import type { PlanId } from "./pricing";

/** Values the access request form sends; the API route and the database accept these only. */
export type CoachingSetting = "gym" | "online" | "both";
export type ClientCount = "1-5" | "6-15" | "16-40" | "40+";
export type ClientPhones = "android" | "iphone" | "mixed";

export type CoachContent = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    lede: string;
    primary: string;
    secondary: string;
    /** The founding offer, under the buttons (D4). `{price}` is the lowest founding monthly price (`offerText`). */
    offer: string;
    /** Under the buttons: which phones clients can train on. */
    platformNote: string;
    /** Under the buttons, the whole sentence links to the consumer home page. */
    appLinkText: string;
    /** The builder crop beside the headline; the German one says the coach app is in English. */
    screenshotAlt: string;
  };
  /** The demo video and the three steps it walks through (anchor #how). */
  how: {
    title: string;
    intro: string;
    video: {
      /** Names the video for the page; the poster's alt stays empty, `transcript` is the text equivalent. */
      label: string;
      /** The summary of the disclosure that holds the transcript. */
      transcriptLabel: string;
      /** What the video shows, one line per caption (the burned-in captions, in the page's language). */
      transcript: string[];
    };
    /** `stat`: the step's moment as a short line with the stills' real numbers (plan 161). */
    steps: { title: string; text: string; stat: string }[];
    /** Below md the video's three moments as stills (UI-C9): a crop or a phone screenshot, with an HTML caption. */
    stills: { shot: CoachCropId | ScreenshotId; alt: string; caption: string }[];
  };
  /**
   * "Compared with what you use now" (CPY-C2): no competitor names. The first item carries "a real
   * training app, not a thin companion"; `phones` are the clients' app under the list (plan 160).
   */
  why: {
    title: string;
    intro: string;
    items: { title: string; text: string }[];
    phones: { screenshot: ScreenshotId; screenshotAlt: string; caption: string }[];
  };
  features: {
    title: string;
    blocks: {
      id: string;
      title: string;
      text: string;
      bullets: string[];
      shot: CoachCropId;
      shotAlt: string;
      /** One label per marker in COACH_CROP_MARKERS for this crop, in that order. */
      callouts: string[];
    }[];
  };
  /** The price table (#pricing, spec 17). Prices come from `pricing.ts`; the strings hold placeholders only. */
  pricing: {
    title: string;
    intro: string;
    plans: Record<PlanId, string>;
    /** `{n}` is the plan's client limit. */
    clients: string;
    /** `{price}` is the monthly price. */
    perMonth: string;
    /** `{price}` is the yearly price. */
    perYear: string;
    /** `{price}` is the founding monthly price, `{yearly}` the founding yearly price. */
    founding: string;
    /** Under the free plan's price. */
    freeNote: string;
    /** "More than 60 clients?" with the linked part that goes to the form. */
    larger: { text: string; link: string };
  };
  /** The founding offer and the founder block beside the form (D3c, D4). */
  early: {
    title: string;
    /** The same sentence as `hero.offer`, with `{price}`. */
    offer: string;
    /** The free tier and the notice promise, from the pilot terms. */
    offerNote: string;
    /** Shown only while PILOT_SPOTS is a number; `{n}` is that number. */
    spots: string;
    bullets: string[];
    founder: {
      name: string;
      photoAlt: string;
      /** The two sentences in Joseph's voice (owner approval pending). */
      text: string[];
      promise: string;
    };
    /** The offer card's button, to the form (#request). */
    cta: string;
    /** "No card needed · End any time · DPA available": `dpa` is the linked part. */
    assurances: { text: string; dpa: string; dpaHref: string };
  };
  form: {
    title: string;
    labels: {
      name: string;
      email: string;
      coachingSetting: string;
      clientCount: string;
      clientPhones: string;
      message: string;
      /** Shown beside the optional field's label. */
      optional: string;
      /** Accessible name of the Turnstile widget's container. */
      turnstile: string;
      options: {
        coachingSetting: Record<CoachingSetting, string>;
        clientCount: Record<ClientCount, string>;
        clientPhones: Record<ClientPhones, string>;
      };
    };
    submit: string;
    sending: string;
    /** The button label while a press waits for the security check. */
    finishing: string;
    /** Under the button; `privacyLink` is the sentence that links to the privacy policy. */
    note: { text: string; privacyLink: string };
    /** Replaces the form on success; `{name}` is the name the trainer typed. */
    thanks: string;
    /** Label of the Google Play link under the thank-you. */
    thanksPlay: string;
    errors: {
      nameRequired: string;
      nameTooLong: string;
      emailRequired: string;
      emailInvalid: string;
      emailTooLong: string;
      coachingSettingRequired: string;
      clientCountRequired: string;
      clientPhonesRequired: string;
      messageTooLong: string;
      network: string;
      server: string;
      /** The route answered 429: too many requests from this connection. */
      rateLimited: string;
      turnstile: string;
    };
    noScript: string;
  };
  faq: FaqContent;
  closing: { title: string; text: string; button: string };
  config: { turnstileSiteKey: string; apiUrl: string; coachAppUrl: string; contactEmail: string };
};
