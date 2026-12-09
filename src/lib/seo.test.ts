import { expect, test } from "vitest";
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd, faqJsonLd, mobileAppJsonLd, playUrl, softwareApplicationJsonLd } from "./seo";

test("absoluteUrl", () => {
  expect(absoluteUrl("/")).toBe("https://musclequest.app/");
  expect(absoluteUrl("/help/")).toBe("https://musclequest.app/help/");
});

test("playUrl tags the placement", () => {
  const url = new URL(playUrl("hero"));
  expect(url.origin + url.pathname).toBe("https://play.google.com/store/apps/details");
  expect(url.searchParams.get("id")).toBe("com.isotronic.musclequest");
  expect(url.searchParams.get("utm_source")).toBe("website");
  expect(url.searchParams.get("utm_campaign")).toBe("hero");
});

test("mobileAppJsonLd is free, Android, no rating", () => {
  const ld = mobileAppJsonLd() as Record<string, any>;
  expect(ld["@type"]).toBe("MobileApplication");
  expect(ld.operatingSystem).toBe("Android");
  expect(ld.offers.price).toBe("0");
  expect(ld.aggregateRating).toBeUndefined();
});

test("faqJsonLd and breadcrumbJsonLd", () => {
  const faq = faqJsonLd([{ question: "Q?", answer: "A." }]) as any;
  expect(faq.mainEntity[0].acceptedAnswer.text).toBe("A.");
  const bc = breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Help", path: "/help/" }]) as any;
  expect(bc.itemListElement[1]).toMatchObject({ position: 2, item: "https://musclequest.app/help/" });
});

test("playUrl tags the coach page's thank-you link", () => {
  expect(new URL(playUrl("coach")).searchParams.get("utm_campaign")).toBe("coach");
});

test("softwareApplicationJsonLd describes the coach web app", () => {
  const ld = softwareApplicationJsonLd() as Record<string, any>;
  expect(ld["@type"]).toBe("SoftwareApplication");
  expect(ld.name).toBe("MuscleQuest Coach");
  expect(ld.applicationCategory).toBe("BusinessApplication");
  expect(ld.operatingSystem).toBe("Web");
  expect(ld.url).toBe("https://musclequest.app/coach/");
  expect(ld.author).toEqual((mobileAppJsonLd() as Record<string, any>).author);
  expect(ld.offers).toBeUndefined();
});

test("mobileAppJsonLd adds aggregateRating only with passing proof and a rating count", () => {
  const rating = (ld: object) => (ld as Record<string, any>).aggregateRating;
  expect(rating(mobileAppJsonLd({ rating: 4.6, installs: 5000, ratingCount: 120 }))).toEqual({
    "@type": "AggregateRating",
    ratingValue: 4.6,
    ratingCount: 120,
    bestRating: 5,
    worstRating: 1,
  });
  expect(rating(mobileAppJsonLd({ rating: 4.6, installs: 5000, ratingCount: null }))).toBeUndefined();
  expect(rating(mobileAppJsonLd({ rating: 4.0, installs: 5000, ratingCount: 120 }))).toBeUndefined();
  expect(rating(mobileAppJsonLd({ rating: 4.6, installs: 500, ratingCount: 120 }))).toBeUndefined();
});

test("mobileAppJsonLd prices in GBP", () => {
  expect((mobileAppJsonLd() as any).offers.priceCurrency).toBe("GBP");
});

test("playUrl tags the free tracker landing page (plan 162)", () => {
  expect(new URL(playUrl("free-tracker")).searchParams.get("utm_campaign")).toBe("free-tracker");
});

test("articleJsonLd names the author, both dates and the URL (plan 162)", () => {
  const ld = articleJsonLd({ headline: "H", description: "D", path: "/blog/x/", inLanguage: "en-GB", datePublished: new Date("2026-12-09T00:00:00Z") }) as Record<string, any>;
  expect(ld["@type"]).toBe("Article");
  expect(ld.author.name).toBe("Joseph Bouqdib");
  expect(ld.datePublished).toBe("2026-12-09T00:00:00.000Z");
  expect(ld.dateModified).toBe(ld.datePublished);
  expect(ld.url).toBe("https://musclequest.app/blog/x/");
});

test("playUrl tags the phone header pill and the privacy band (plan 159)", () => {
  expect(new URL(playUrl("header-phone")).searchParams.get("utm_campaign")).toBe("header-phone");
  expect(new URL(playUrl("privacy")).searchParams.get("utm_campaign")).toBe("privacy");
});
