import { describe, expect, test } from "vitest";
import { coachContent } from "./index";
import { readFileSync } from "node:fs";
import { coachCrop, screenshot, type ScreenshotId } from "../../data/screenshots";
import { COACH_CROP_MARKERS } from "./cropMarkers";
import { PILOT_SPOTS } from "./offer";

const en = coachContent("en");
const de = coachContent("de");

/** Every key path with its value type, and every array's length, so the two locales can be compared. */
function shape(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((item, i) => shape(item, `${path}[${i}]`))];
  if (value !== null && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .flatMap((key) => shape((value as Record<string, unknown>)[key], `${path}.${key}`));
  }
  return [`${path}:${typeof value}`];
}

function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => strings(item, `${path}[${i}]`));
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => strings(item, `${path}.${key}`));
  }
  return [];
}

function screenshotIds(value: unknown): ScreenshotId[] {
  if (Array.isArray(value)) return value.flatMap(screenshotIds);
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => (key === "screenshot" ? [item as ScreenshotId] : screenshotIds(item)));
  }
  return [];
}

describe("coach content", () => {
  test("German keeps the English structure, keys and list lengths", () => {
    expect(shape(de)).toEqual(shape(en));
  });

  test("section list lengths", () => {
    for (const content of [en, de]) {
      expect(content.how.steps).toHaveLength(3);
      expect(content.why.items).toHaveLength(5);
      expect(content.features.blocks).toHaveLength(4);
      expect(content.clients.columns).toHaveLength(3);
      expect(content.faq.items).toHaveLength(12);
      expect(content.early.founder.text).toHaveLength(2);
    }
  });

  test("client columns use the same screenshots in both locales", () => {
    expect(screenshotIds(de)).toEqual(screenshotIds(en));
    expect(de.features.blocks.map((b) => b.id)).toEqual(en.features.blocks.map((b) => b.id));
  });

  test("feature crops: same crops in both locales, a file for each, one label per marker, at most 3", () => {
    expect(de.features.blocks.map((b) => b.shot)).toEqual(en.features.blocks.map((b) => b.shot));
    for (const content of [en, de]) {
      for (const block of content.features.blocks) {
        expect(() => coachCrop(block.shot)).not.toThrow();
        expect(block.callouts, block.id).toHaveLength(COACH_CROP_MARKERS[block.shot].length);
        expect(block.callouts.length).toBeLessThanOrEqual(3);
      }
    }
    expect(() => coachCrop("builder")).not.toThrow();
  });

  test("callout markers sit on the image", () => {
    for (const markers of Object.values(COACH_CROP_MARKERS)) {
      for (const m of markers) {
        expect(m.x).toBeGreaterThanOrEqual(0);
        expect(m.x).toBeLessThanOrEqual(100);
        expect(m.y).toBeGreaterThanOrEqual(0);
        expect(m.y).toBeLessThanOrEqual(100);
      }
    }
  });

  test("the English transcript is the video's caption file, line for line", () => {
    const vtt = readFileSync(new URL("../../../public/media/coach-demo.en.vtt", import.meta.url), "utf8");
    const cues = vtt.split(/\n\n+/).slice(1).map((cue) => cue.split("\n").slice(1).join(" ").trim()).filter(Boolean);
    expect(en.how.video.transcript).toEqual(cues);
  });

  test("the German page says the coach app and the video are in English", () => {
    expect(de.hero.screenshotAlt).toContain("Englisch");
    expect(de.how.video.label).toContain("Englisch");
    for (const block of de.features.blocks) expect(block.shotAlt, block.id).toContain("Englisch");
  });

  test("the founding offer (D4): the agreed sentences, no price, the pilot spots from one constant", () => {
    expect(en.hero.offer).toBe("Free until launch. Pilot trainers then lock in a founding price of half the launch price, which never goes up while they stay subscribed.");
    for (const content of [en, de]) {
      for (const text of [content.hero.offer, content.early.offer, content.early.offerNote, ...content.faq.items.map((i) => i.answer)]) expect(text).not.toMatch(/for life|lebenslang|dauerhaft 50/);
    }
    const cost = en.faq.items.find((i) => i.question.startsWith("What will it cost"))!;
    expect(cost.link?.href).toBe("https://coach.musclequest.app/legal");
    expect(cost.answer).toContain("ends if the subscription ends");
    expect(de.faq.items.find((i) => i.question.startsWith("Was kostet"))!.answer).toContain("Gründungspreis");
    expect(en.early.offer).toBe(en.hero.offer);
    expect(de.early.offer).toBe(de.hero.offer);
    for (const content of [en, de]) {
      expect(content.early.spots).toContain("{n}");
      expect(content.early.offerNote).toContain("5");
      for (const text of [content.hero.offer, content.early.offer, content.early.offerNote, ...content.faq.items.map((i) => i.answer)]) {
        expect(text).not.toMatch(/[£€$]/);
      }
    }
    expect(PILOT_SPOTS === null || (Number.isInteger(PILOT_SPOTS) && PILOT_SPOTS > 0)).toBe(true);
  });

  test("the personal setup call replaces the two-day setup line, and the thank-you says the same", () => {
    expect(en.early.bullets[0]).toBe("Personal setup: a 20-minute call to build your first template together");
    for (const content of [en, de]) {
      expect(content.form.thanks).toMatch(/20/);
      expect(content.early.bullets.join(" ")).not.toMatch(/two days|zwei Tagen/);
    }
  });

  test("the founder block links the DPA", () => {
    for (const content of [en, de]) {
      expect(content.early.assurances.dpaHref).toBe("https://coach.musclequest.app/legal");
      expect(content.early.founder.name).toBe("Joseph Bouqdib");
    }
    expect(`${en.early.assurances.text} ${en.early.assurances.dpa}`).toBe("No card needed · End any time · DPA available");
    expect(en.early.founder.promise).toBe("I set up every pilot account myself.");
  });

  test("the GDPR and cost answers link the coach app's public legal page", () => {
    for (const content of [en, de]) {
      const links = content.faq.items.flatMap((i) => (i.link ? [i.link.href] : []));
      expect(links).toEqual(Array(2).fill("https://coach.musclequest.app/legal"));
    }
  });

  test("no old demo name and no competitor named", () => {
    for (const content of [en, de]) {
      for (const [path, text] of strings(content)) {
        expect(text, path).not.toMatch(/Alex Morgan|Trainerize|TrueCoach|Everfit|Hevy|waitlist|Warteliste/i);
      }
    }
  });

  test("every screenshot id has a file", () => {
    const ids = screenshotIds(en);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect(() => screenshot(id, "en")).not.toThrow();
    for (const id of ids) expect(() => screenshot(id, "de")).not.toThrow();
  });

  test("no exclamation mark or em dash anywhere (voice guide), thank-you included", () => {
    for (const content of [en, de]) {
      for (const [path, text] of strings(content)) {
        expect(text, path).not.toMatch(/[!\u2014]/);
      }
    }
  });

  test("the thank-you carries the name placeholder", () => {
    expect(en.form.thanks).toContain("{name}");
    expect(de.form.thanks).toContain("{name}");
  });

  test("headline split", () => {
    expect([en.hero.titleLead, en.hero.titleAccent]).toEqual(["Build the plan once.", "See every set they log."]);
    expect([de.hero.titleLead, de.hero.titleAccent]).toEqual(["Plan einmal erstellen.", "Jeden Satz sehen."]);
  });

  test("meta titles fit 60 characters", () => {
    expect(en.meta.title).toBe("MuscleQuest Coach: plan, track and progress your clients");
    expect(de.meta.title).toBe("MuscleQuest Coach: Klienten planen, begleiten, steigern");
    for (const content of [en, de]) expect(content.meta.title.length).toBeLessThanOrEqual(60);
  });

  test("config", () => {
    for (const content of [en, de]) {
      expect(content.config.apiUrl).toMatch(/\/api\/access-requests$/);
      expect(content.config.coachAppUrl).toBe("https://coach.musclequest.app");
      expect(content.config.contactEmail).toBe("coach@musclequest.app");
      expect(content.config.turnstileSiteKey).toMatch(/^0x/);
    }
  });

  test("the error lines that offer email name the contact address", () => {
    for (const content of [en, de]) {
      expect(content.form.errors.server).toContain(content.config.contactEmail);
      expect(content.form.errors.network).toContain(content.config.contactEmail);
      expect(content.form.errors.turnstile).toContain(content.config.contactEmail);
      expect(content.form.noScript).toContain(content.config.contactEmail);
    }
  });
});
