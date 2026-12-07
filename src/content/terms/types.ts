/**
 * The terms of use of the app, one object per language. Strings are trusted HTML written here (links, <strong>),
 * rendered with set:html. The English and German objects must keep the same sections, anchors and block shapes
 * (terms.test.ts).
 */
export type TermsBlock = { kind: "p"; html: string } | { kind: "ul"; items: string[] };

export type TermsSection = {
  /** Stable anchor of the section's heading. */
  id: string;
  title: string;
  blocks: TermsBlock[];
};

export type TermsContent = {
  meta: { title: string; description: string };
  title: string;
  /** "Last updated: ..." line under the title. */
  updated: string;
  contentsLabel: string;
  /** Paragraphs (trusted HTML) between the date and the contents list. */
  intro: string[];
  sections: TermsSection[];
};
