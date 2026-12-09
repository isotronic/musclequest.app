// Strips a leading emoji (a pictograph, a flag, or a ZWJ/modifier/variation-selector sequence of them) and the
// whitespace after it. Used on changelog headings in the render only; the synced JSON stays as it is.
const LEADING_EMOJI =
  /^(?:\p{Regional_Indicator}{2}|\p{Extended_Pictographic})(?:️|⃣|\p{Emoji_Modifier}|‍\p{Extended_Pictographic})*\s*/u;

export function stripLeadingEmoji(text: string): string {
  return text.replace(LEADING_EMOJI, "");
}
