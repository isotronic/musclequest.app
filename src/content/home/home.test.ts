import { describe, expect, test } from "vitest";
import { home as en } from "./en";
import { home as de } from "./de";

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
});
