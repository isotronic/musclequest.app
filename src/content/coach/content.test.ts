import { describe, expect, test } from "vitest";
import { coachContent } from "./index";
import { readFileSync } from "node:fs";
import { coachCrop, isCoachCropId, screenshot, type ScreenshotId } from "../../data/screenshots";
import { COACH_CROP_MARKERS } from "./cropMarkers";
import { PILOT_SPOTS } from "./offer";
import { offerText } from "./offerText";
import { formatPrice, lowestFoundingMonthly } from "./pricing";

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
      expect(content.why.items).toHaveLength(3);
      expect(content.features.blocks).toHaveLength(3);
      expect(content.why.phones).toHaveLength(3);
      expect("clients" in content).toBe(false);
      expect(content.faq.items).toHaveLength(12);
      expect(content.early.founder.text).toHaveLength(2);
    }
  });

  test("the library folds into the builder row (plan 160)", () => {
    expect(en.features.blocks.map((b) => b.id)).toEqual(["builder", "history", "progression"]);
    expect(en.features.blocks[0]!.text).toContain("Over 1,200 exercises your clients already know");
    expect(de.features.blocks[0]!.text).toContain("Über 1.200 Übungen, die Ihre Klienten schon kennen");
    expect(en.why.items[0]!.title).toBe("A real training app, not a thin companion");
    expect(en.early.cta).toBe("Request access");
    expect(de.early.cta).toBe("Zugang anfragen");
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

  test("how stills: three readable stills on phones, the same shots in both locales, a file for each", () => {
    expect(en.how.stills.map((s) => s.caption)).toEqual(["You set 102.5 kg", "Jamie logs it", "You see the set"]);
    expect(de.how.stills.map((s) => s.caption)).toEqual(["Sie setzen 102,5 kg", "Jamie trägt ihn ein", "Sie sehen den Satz"]);
    expect(en.how.stills.map((s) => s.shot)).toEqual(["builder", "workout", "session"]);
    expect(de.how.stills.map((s) => s.shot)).toEqual(en.how.stills.map((s) => s.shot));
    for (const [locale, content] of [["en", en], ["de", de]] as const) {
      for (const s of content.how.stills) {
        expect(s.alt.length).toBeGreaterThan(20);
        expect(() => (isCoachCropId(s.shot) ? coachCrop(s.shot) : screenshot(s.shot, locale))).not.toThrow();
      }
    }
  });

  test("the steps carry a stat line whose numbers are the stills' (plan 161)", () => {
    expect(en.how.steps.map((s) => s.stat)).toEqual(["You set 102.5 kg", "Jamie logs 102.5 × 8", "You see the set"]);
    expect(de.how.steps.map((s) => s.stat)).toEqual(["Sie setzen 102,5 kg", "Jamie trägt 102,5 × 8 ein", "Sie sehen den Satz"]);
    expect(en.how.steps[0]!.stat).toBe(en.how.stills[0]!.caption);
    expect(de.how.steps[0]!.stat).toBe(de.how.stills[0]!.caption);
    // The second still is the set screen at 102.5 kg for 8 reps (its alt says so).
    expect(en.how.stills[1]!.alt).toContain("102.5 kg and 8 reps");
    expect(de.how.stills[1]!.alt).toContain("102,5 kg und 8 Wiederholungen");
  });

  test("each transcript is its cut's caption file, line for line", () => {
    for (const [content, file] of [[en, "coach-demo.v3.en.vtt"], [de, "de/coach-demo.v3.de.vtt"]] as const) {
      const vtt = readFileSync(new URL(`../../../public/media/${file}`, import.meta.url), "utf8");
      const cues = vtt.split(/\n\n+/).slice(1).map((cue) => cue.split("\n").slice(1).join(" ").trim()).filter(Boolean);
      expect(content.how.video.transcript, file).toEqual(cues);
    }
  });

  test("the German page says the coach app is in English; its video has German captions", () => {
    expect(de.hero.screenshotAlt).toContain("Englisch");
    expect(de.how.video.label).toContain("Coach-App ist auf Englisch");
    expect(de.how.video.label).toContain("Untertitel sind auf Deutsch");
    expect(de.how.video.label).not.toMatch(/Video ist auf Englisch/);
    for (const block of de.features.blocks) expect(block.shotAlt, block.id).toContain("Englisch");
  });

  test("the founding offer: real prices from one source, the pilot spots from one constant", () => {
    expect(en.hero.offer).toBe("Free until launch. Then pilot trainers pay half, from {price} a month, and their price never goes up while they stay subscribed.");
    expect(de.hero.offer).toBe("Kostenlos bis zum Start. Danach zahlen Pilot-Trainer die Hälfte, ab {price} im Monat, und ihr Preis steigt nie, solange das Abo besteht.");
    expect(en.early.offer).toBe(en.hero.offer);
    expect(de.early.offer).toBe(de.hero.offer);
    expect(offerText(en.hero.offer, "en")).toContain(`from ${formatPrice(lowestFoundingMonthly("en"), "en")} a month`);
    expect(offerText(en.hero.offer, "en")).toContain("from £6 a month");
    expect(offerText(de.hero.offer, "de")).toContain("ab 7\u00a0€ im Monat");
    const cost = en.faq.items.find((i) => i.question.startsWith("What will it cost"))!;
    const deCost = de.faq.items.find((i) => i.question.startsWith("Was kostet"))!;
    expect(cost.link?.href).toBe("https://coach.musclequest.app/legal");
    expect(cost.answer).toContain("ends if the subscription ends");
    expect(cost.answer).toContain("The paid plans and their prices are in the price table above.");
    expect(deCost.answer).toContain("Gründungspreis");
    expect(deCost.answer).toContain("Die kostenpflichtigen Tarife und ihre Preise stehen in der Preistabelle oben.");
    // The table shows the prices and the free plan, so the answer no longer says they arrive by email (review).
    expect(cost.answer).not.toContain("Prices, the launch date and what the free plan includes");
    expect(deCost.answer).not.toContain("Preise, Starttermin und der Umfang des kostenlosen Tarifs");
    expect(cost.answer).toContain("The launch date reaches you by email at least 30 days before launch");
    expect(deCost.answer).toContain("Den Starttermin erfahren Sie per E-Mail mindestens 30 Tage vor dem Start");
    for (const [content, costAnswer] of [[en, cost.answer], [de, deCost.answer]] as const) {
      const pricingStrings = [content.pricing.title, content.pricing.intro, ...Object.values(content.pricing.plans), content.pricing.clients, content.pricing.perMonth, content.pricing.perYear, content.pricing.founding, content.pricing.freeNote, content.pricing.larger.text, content.pricing.larger.link];
      const offerish = [content.hero.offer, content.early.offer, content.early.offerNote, ...content.faq.items.map((i) => i.answer)];
      for (const text of offerish) expect(text).not.toMatch(/for life|lebenslang|dauerhaft 50/);
      for (const text of [...offerish, ...pricingStrings]) expect(text).not.toMatch(/[£€$]/);
      expect(content.early.spots).toContain("{n}");
      expect(content.early.offerNote).toContain("5");
      expect(content.early.offerNote).toContain("30");
      // "Never goes up" belongs to the founding price only (owner: no fixed price promised to anyone else).
      const allowed = new Set([content.hero.offer, content.early.offer, costAnswer]);
      for (const text of [...offerish, ...pricingStrings]) {
        if (!allowed.has(text)) expect(text).not.toMatch(/never goes up|steigt nie/);
      }
      expect(content.pricing.clients).toContain("{n}");
      expect(content.pricing.perMonth).toContain("{price}");
      expect(content.pricing.perYear).toContain("{price}");
      expect(content.pricing.founding).toContain("{price}");
      expect(content.pricing.founding).toContain("{yearly}");
    }
    expect(PILOT_SPOTS === null || (Number.isInteger(PILOT_SPOTS) && PILOT_SPOTS > 0)).toBe(true);
  });

  test("coach claims match the app (audit 2026-12-08)", () => {
    for (const content of [en, de]) {
      const all = strings(content);
      for (const [path, text] of all) {
        expect(text, path).not.toMatch(/(choose|decide) what (to share|you see|they share)|wählen, was|entscheiden, was Sie sehen/i);
        expect(text, path).not.toMatch(/backups in the EU|Sicherungen in der EU/);
      }
      const gdpr = content.faq.items.find((i) => /GDPR|DSGVO/.test(i.question))!;
      expect(gdpr.answer).toContain(content === en ? "Ireland" : "Irland");
      expect(gdpr.answer).toContain("30");
      expect(content.early.spots).toContain("{n}");
    }
    expect(en.how.steps[1]!.text).toBe("Send them a code. They enter it in the MuscleQuest app, agree to share, and choose from when.");
    expect(de.how.steps[1]!.text).toBe("Schicken Sie einen Code. Ihr Klient gibt ihn in der MuscleQuest-App ein, stimmt dem Teilen zu und wählt, ab wann.");
    expect(en.early.spots).toBe("Pilot limited to {n} trainers");
    expect(de.early.spots).toBe("Pilotphase auf {n} Trainer begrenzt");
    expect(en.closing.text).toBe("Free until launch, set up with you on a call.");
    expect(de.closing.text).toBe("Kostenlos bis zum Start, eingerichtet mit Ihnen in einem Gespräch.");
    expect(en.closing.button).toBe("Request access");
    expect(de.closing.button).toBe("Zugang anfragen");
    for (const [path, text] of strings(en)) {
      if (path === ".hero.primary") continue;
      expect(text, path).not.toMatch(/Request early access|Join the pilot|get access/i);
    }
    for (const [path, text] of strings(de)) {
      if (path === ".hero.primary") continue;
      expect(text, path).not.toMatch(/Frühen Zugang anfragen|Steigen Sie in die Pilotphase ein|bekomme ich Zugang/);
    }
    expect(en.form.errors.rateLimited).toBe("Too many requests from this connection. Try again in an hour, or email coach@musclequest.app.");
    expect(de.form.errors.rateLimited).toBe("Zu viele Anfragen von dieser Verbindung. Versuchen Sie es in einer Stunde erneut oder schreiben Sie an coach@musclequest.app.");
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
