import { describe, expect, test } from "vitest";
import { home as en } from "./en";
import { home as de } from "./de";
import { t } from "../../i18n/ui";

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
    expect(de.coachBand.link.href).toBe(en.coachBand.link.href);
    expect(de.faq.items.map((i) => i.link?.href)).toEqual(en.faq.items.map((i) => i.link?.href));
  });
});

describe("home content", () => {
  test("the hero carries the free headline and the accent line (D2 A)", () => {
    expect(en.hero.titleLead).toBe("The workout tracker that's actually free.");
    expect(en.hero.titleAccent).toBe("No ads. No subscription. No account.");
  });
  test("the coach band links the coach page", () => {
    expect(en.coachBand.link.href).toBe("/coach/");
  });
  test("the closing card's title is CPY-H5's", () => {
    expect(en.download.title).toBe("Your next PR starts here");
  });
  test("the bento has the five features and four small things", () => {
    expect(en.more.tiles.slice(0, 5).map((t) => t.id)).toEqual(["plans", "stats", "measurements", "friends", "coaching"]);
    expect(en.more.tiles).toHaveLength(9);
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
});
