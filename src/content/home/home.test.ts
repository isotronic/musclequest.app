import { describe, expect, test } from "vitest";
import { home as en } from "./en";
import { home as de } from "./de";
import { t } from "../../i18n/ui";
import { allPlans } from "../../lib/plans";

// The German home page must keep the English structure: same anchors, loops, tiles and list lengths.
describe("German home content", () => {
  test("feature blocks match by id and loop", () => {
    expect(de.features.blocks.map((b) => [b.id, b.loop])).toEqual(en.features.blocks.map((b) => [b.id, b.loop]));
  });
  test("bento tiles match by id, size and screenshot", () => {
    const shape = (c: typeof en) => c.more.tiles.map((t) => [t.id, t.size, t.screenshot ?? null]);
    expect(shape(de)).toEqual(shape(en));
  });
  test("lists have the same lengths", () => {
    expect(de.features.blocks.map((b) => b.bullets.length)).toEqual(en.features.blocks.map((b) => b.bullets.length));
    expect(de.privacy.items).toHaveLength(en.privacy.items.length);
    expect(de.faq.items).toHaveLength(en.faq.items.length);
  });
  test("links point at the same English paths (the components localise them)", () => {
    expect(de.more.tiles.map((x) => x.link?.href)).toEqual(en.more.tiles.map((x) => x.link?.href));
    expect(de.faq.items.map((i) => i.link?.href)).toEqual(en.faq.items.map((i) => i.link?.href));
  });
});

describe("home content", () => {
  test("the hero carries the free headline and the accent line (D2 A)", () => {
    expect(en.hero.titleLead).toBe("The workout tracker that's actually free.");
    expect(en.hero.titleAccent).toBe("No ads. No subscription. No account.");
  });
  test("the coach band is gone and the coaching tile links the coach page (STR-02)", () => {
    for (const c of [en, de]) expect(Object.keys(c)).not.toContain("coachBand");
    expect(en.more.tiles.find((x) => x.id === "coaching")!.link).toEqual({ label: "Are you a trainer? See MuscleQuest Coach", href: "/coach/?src=home" });
    expect(de.more.tiles.find((x) => x.id === "coaching")!.link).toEqual({ label: "Du bist Trainer? MuscleQuest Coach ansehen", href: "/coach/?src=home" });
  });
  test("the founder strip says why it is free (CPY-H8)", () => {
    expect(en.founder).toEqual({
      title: "Why is it free?",
      text: "I'm Joseph. I build MuscleQuest on my own and train with it every week. It costs little to run because your training stays on your phone, and trainers pay for the coaching tools, so there is nothing to sell: no ads, no data, no subscription.",
      link: "Every update since 2024",
    });
    expect(de.founder).toEqual({
      title: "Warum kostenlos?",
      text: "Ich bin Joseph. Ich entwickle MuscleQuest allein und trainiere selbst jede Woche damit. Der Betrieb kostet wenig, weil dein Training auf deinem Handy bleibt und Trainer für die Coaching-Werkzeuge zahlen. Deshalb gibt es nichts zu verkaufen: keine Werbung, keine Daten, kein Abo.",
      link: "Jede Neuerung seit 2024",
    });
    for (const c of [en, de]) for (const v of Object.values(c.founder)) expect(v).not.toContain("\u2014");
  });
  test("the closing card's title is CPY-H5's", () => {
    expect(en.download.title).toBe("Your next PR starts here");
  });
  test("the bento has the five features and five small things (the gym floor joined in plan 161)", () => {
    expect(en.more.tiles.slice(0, 5).map((t) => t.id)).toEqual(["plans", "stats", "measurements", "friends", "coaching"]);
    expect(en.more.tiles).toHaveLength(10);
  });
  test("every tile with a screenshot has its alt text", () => {
    for (const c of [en, de]) for (const t of c.more.tiles) if (t.screenshot) expect(t.screenshotAlt).toBeTruthy();
  });
  test("estimated one-rep max is glossed once (CPY-H6)", () => {
    const text = JSON.stringify(en);
    expect(text.match(/one-rep max \(1RM\)/g)).toHaveLength(1);
  });
  test("no em dashes in the copy", () => {
    expect(JSON.stringify(en)).not.toContain("—");
    expect(JSON.stringify(de)).not.toContain("—");
  });
  test("home claims match the app (audit 2026-12-08)", () => {
    for (const c of [en, de]) {
      const text = JSON.stringify(c);
      expect(text).not.toMatch(/reps or sets|Wiederholungen oder Sätze|for every exercise|für jede Übung"|Delete in a tap|Mit einem Tippen gelöscht/);
    }
    expect(en.features.blocks[1]!.text).toBe("Turn on weight suggestions and tell MuscleQuest how each exercise felt: it suggests when to add weight or reps, and when to ease off. Nothing changes without your OK.");
    expect(de.features.blocks[1]!.text).toBe("Schalte Gewichtsvorschläge ein und sag MuscleQuest, wie sich jede Übung angefühlt hat: Die App schlägt vor, wann du Gewicht oder Wiederholungen erhöhen kannst und wann du besser kürzertrittst. Ohne dein OK ändert sich nichts.");
    expect(en.features.blocks[1]!.bullets).toContain("Your estimated one-rep max (1RM) charted for every lift");
    expect(de.features.blocks[1]!.bullets).toContain("Dein geschätztes Maximalgewicht (1RM) als Kurve für jede Hantelübung");
    expect(en.privacy.items.map((i) => i.title)).toContain("Delete any time");
    expect(de.privacy.items.map((i) => i.title)).toContain("Jederzeit löschen");
    expect(en.hero.lede).toBe("Your training stays on your phone and works offline in any gym, with every feature free.");
    expect(de.hero.lede).toBe("Dein Training bleibt auf deinem Handy und läuft offline in jedem Studio, mit allen Funktionen kostenlos.");
    expect(en.hero.platformNote).toBe("Android today. iPhone is planned.");
    expect(de.hero.platformNote).toBe("Heute für Android. iPhone ist geplant.");
    expect(t("en", "home.platformPill")).toBe("Free on Android");
    expect(t("de", "home.platformPill")).toBe("Kostenlos für Android");
    expect(en.more.tiles.find((x) => x.id === "plans")!.cta).toBe("See the 11 plans →");
    expect(de.more.tiles.find((x) => x.id === "plans")!.cta).toBe("Alle 11 Pläne ansehen →");
    const offline = (c: typeof en) => c.faq.items.find((i) => /offline/.test(i.question))!.answer;
    expect(offline(en)).toContain("Download all exercise animations");
    expect(offline(de)).toContain("Alle Übungsanimationen herunterladen");
    const backups = (c: typeof en) => c.faq.items.find((i) => /backups|Sicherungen/.test(i.question))!.answer;
    expect(backups(en)).toContain("more than 30 days old and you have trained since");
    expect(backups(de)).toContain("älter als 30 Tage ist und du seitdem trainiert hast");
  });
  test("the plans tile counts the plans the site has", () => {
    const n = allPlans().length;
    expect(en.more.tiles.find((x) => x.id === "plans")!.cta).toContain(`${n} plans`);
    expect(de.more.tiles.find((x) => x.id === "plans")!.cta).toContain(`${n} Pläne`);
  });
});

describe("identity numbers (plan 161)", () => {
  test("the hero stat is the week the home screenshot shows (3 of 4)", () => {
    expect(en.hero.stat).toEqual({ value: "3 of 4", label: "this week", done: 3, total: 4 });
    expect(de.hero.stat).toEqual({ value: "3 von 4", label: "diese Woche", done: 3, total: 4 });
  });
  test("the privacy band's zeros are literally true", () => {
    expect(en.privacy.stats).toEqual([{ value: "0", label: "ads" }, { value: "0", label: "advertising IDs" }, { value: "0", label: "accounts needed" }]);
    expect(de.privacy.stats).toEqual([{ value: "0", label: "Werbung" }, { value: "0", label: "Werbe-IDs" }, { value: "0", label: "Konten nötig" }]);
  });
  test("the bento is titled More in the app", () => {
    expect(en.more.title).toBe("More in the app");
    expect(de.more.title).toBe("Mehr in der App");
  });
});

describe("the photo band is gone (plan 161)", () => {
  test("no photo key; its point is a wide gym-floor tile in both languages", () => {
    expect("photo" in en).toBe(false);
    expect("photo" in de).toBe(false);
    const tile = (c: typeof en) => c.more.tiles.find((x) => x.id === "gym-floor");
    expect(tile(en)).toMatchObject({ title: "Made for the gym floor", size: "wide" });
    expect(tile(de)).toMatchObject({ title: "Gemacht für den Kraftraum", size: "wide" });
  });
});
