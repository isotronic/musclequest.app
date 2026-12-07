/**
 * The privacy policy, one object per language. Strings in blocks are trusted HTML written here (links, <strong>,
 * <code>), rendered with set:html. The English and German objects must keep the same sections, anchors and block
 * shapes (privacy.test.ts).
 */
export type PrivacyBlock =
  | { kind: "p"; html: string }
  | { kind: "ul"; items: string[] }
  | { kind: "h3"; id?: string; html: string }
  | { kind: "table"; caption: string; head: string[]; rows: string[][] };

export type PrivacySection = {
  /** Stable anchor of the section's heading. */
  id: string;
  /** Older anchors that still land on this section (rendered as empty targets before the heading). */
  aliases?: string[];
  title: string;
  blocks: PrivacyBlock[];
};

export type PrivacyContent = {
  meta: { title: string; description: string };
  title: string;
  /** "Last updated: ..." line under the title. */
  updated: string;
  contentsLabel: string;
  /** Paragraphs (trusted HTML) between the date and the contents list. */
  intro: string[];
  sections: PrivacySection[];
};
