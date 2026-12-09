import { proof, showsRatingAndInstalls, type Proof } from "../data/proof";

export const SITE_URL = "https://musclequest.app";
export const PLAY_PACKAGE = "com.isotronic.musclequest";
export const SUPPORT_EMAIL = "support@musclequest.app";
export const INSTAGRAM_URL = "https://www.instagram.com/musclequest.app/";
export const AUTHOR_URL = "https://joseph.bouqdib.com";

const AUTHOR = { "@type": "Person", name: "Joseph Bouqdib", url: AUTHOR_URL };

// `plan-<slug>`: the button on a premade plan page. `free-tracker`: the no-ads landing page (plan 162), every badge on it.
// `blog`: the badge at the foot of a blog post.
export type Placement = "hero" | "nav" | "header-phone" | "privacy" | "cta" | "footer" | "404" | "coach" | "free-tracker" | "blog" | `plan-${string}`;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export function playUrl(placement: Placement): string {
  const url = new URL("https://play.google.com/store/apps/details");
  url.searchParams.set("id", PLAY_PACKAGE);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_campaign", placement);
  return url.toString();
}

export function organizationJsonLd(): object {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MuscleQuest",
    url: SITE_URL,
    logo: absoluteUrl("/icon-512.png"),
    email: SUPPORT_EMAIL,
    sameAs: [INSTAGRAM_URL],
  };
}

export function mobileAppJsonLd(p: Pick<Proof, "rating" | "installs" | "ratingCount"> = proof): object {
  // Only when the proof passes its thresholds AND a rating count exists (Google requires ratingCount or reviewCount).
  const rated = showsRatingAndInstalls(p) && p.ratingCount !== null && p.ratingCount > 0;
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "MuscleQuest",
    operatingSystem: "Android",
    applicationCategory: "HealthApplication",
    url: SITE_URL,
    installUrl: `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`,
    image: absoluteUrl("/og-image.png"),
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    author: AUTHOR,
    ...(rated ? { aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, ratingCount: p.ratingCount, bestRating: 5, worstRating: 1 } } : {}),
  };
}

// The coach web app (spec 09). No `offers` until pricing is announced.
export function softwareApplicationJsonLd(): object {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "MuscleQuest Coach",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: absoluteUrl("/coach/"),
    image: absoluteUrl("/og-coach.png"),
    author: AUTHOR,
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, idx) => ({ "@type": "ListItem", position: idx + 1, name: i.name, item: absoluteUrl(i.path) })),
  };
}

// A plain page that sits under others: pairs with a BreadcrumbList. (Not HowTo or FAQPage: the page is a plan, not steps or Q&A.)
export function webPageJsonLd(page: { name: string; description: string; path: string; inLanguage: string }): object {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.name,
    description: page.description,
    url: absoluteUrl(page.path),
    inLanguage: page.inLanguage,
    isPartOf: { "@type": "WebSite", name: "MuscleQuest", url: SITE_URL },
  };
}

// A blog post (plan 162): the author is the founder, the publisher the organisation.
export function articleJsonLd(a: { headline: string; description: string; path: string; inLanguage: string; datePublished: Date; dateModified?: Date | undefined }): object {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    url: absoluteUrl(a.path),
    mainEntityOfPage: absoluteUrl(a.path),
    inLanguage: a.inLanguage,
    datePublished: a.datePublished.toISOString(),
    dateModified: (a.dateModified ?? a.datePublished).toISOString(),
    author: AUTHOR,
    publisher: { "@type": "Organization", name: "MuscleQuest", url: SITE_URL, logo: absoluteUrl("/icon-512.png") },
    image: absoluteUrl("/og-image.png"),
  };
}
