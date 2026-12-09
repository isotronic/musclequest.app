/**
 * Social proof (plan 157, D3). One constant, updated by hand from the Play Console, with the date
 * the numbers were read. Everything that reads it renders nothing while it is empty, and the
 * rating and install count show (on the page and as `aggregateRating`) only once both pass the
 * thresholds below. Today there is no rating and fewer than 1,000 installs.
 */
export type ProofQuote = {
  /** The words, as the person wrote them (no edits beyond trimming). */
  text: string;
  /** How the person agreed to be named, for example "Sam, trains 4 days a week". */
  name: string;
  /** The language the quote is in; a page shows only quotes in its own language. */
  lang: "en" | "de";
};

export type Proof = {
  /** The Play Store rating, for example 4.6, or null when there is none. */
  rating: number | null;
  /** The Play Console's install count, or null when unknown. */
  installs: number | null;
  /** How many ratings the rating rests on (Google requires a count for `aggregateRating`), or null. */
  ratingCount: number | null;
  quotes: ProofQuote[];
  /** The day the numbers were read, YYYY-MM-DD. */
  asOf: string;
};

export const proof: Proof = {
  rating: null,
  installs: null,
  ratingCount: null,
  quotes: [],
  asOf: "2026-12-07",
};

export const MIN_RATING = 4.3;
export const MIN_INSTALLS = 1000;

/** Whether the rating and the install count may show: rating >= 4.3 and installs >= 1,000. */
export function showsRatingAndInstalls(p: Pick<Proof, "rating" | "installs"> = proof): p is { rating: number; installs: number } {
  return p.rating !== null && p.installs !== null && p.rating >= MIN_RATING && p.installs >= MIN_INSTALLS;
}

/** The quotes a page in `lang` shows. */
export function quotesFor(lang: string, p: Pick<Proof, "quotes"> = proof): ProofQuote[] {
  return p.quotes.filter((q) => q.lang === lang);
}

/** Install counts are shown rounded down to a round step, like the Play Store does (1,000+, 5,000+). */
export function roundedInstalls(installs: number): number {
  const steps = [1_000_000, 500_000, 100_000, 50_000, 10_000, 5_000, 1_000];
  return steps.find((s) => installs >= s) ?? installs;
}
