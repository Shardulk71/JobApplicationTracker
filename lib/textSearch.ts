/** Longer than any detail or quote we look for, and short enough to keep the search fast. */
const MAX_SEARCH_LENGTH = 300;

/** Lets text be used inside a pattern without its symbols having a special meaning. */
export function escapeForPattern(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Matches whole words, ignoring case, spacing, and the style of quotes and dashes. */
export function getWordsPattern(value: string) {
  const words = value
    .trim()
    .split(/\s+/)
    .map((word) =>
      escapeForPattern(word)
        .replace(/['‘’`]/g, "['‘’`]")
        .replace(/["“”]/g, '["“”]')
        .replace(/[-‐‑‒–—]/g, "[-‐‑‒–—]"),
    )
    .join("\\s+");
  return new RegExp(`(?<![\\p{L}\\p{N}])${words}(?![\\p{L}\\p{N}])`, "iu");
}

/** Returns the value as the text writes it, or null when the text does not contain it. */
export function findInText(text: string, value: unknown): string | null {
  if (typeof value !== "string" || !value.trim() || value.length > MAX_SEARCH_LENGTH) return null;
  return text.match(getWordsPattern(value))?.[0].replace(/\s+/g, " ") ?? null;
}

/** Includes the private characters Word uses for its bullets. */
export const BULLETS = "•●▪■◦○‣➢✓*·\uF0B7\uF0A7–-";
/** The end of a sentence or bullet point. A line that starts with a lowercase letter continues the one before. */
const SENTENCE_END = new RegExp(`[.!?;](?=\\s|$)|\\n\\s*(?:\\n|[${BULLETS}]\\s|\\p{Lu})|[•●▪■\uF0B7\uF0A7]|$`, "u");
/** Tried after the full opening, in case the rest was copied with a mistake. */
const OPENING_LENGTHS = [6, 4];

/** Finds a sentence from its opening words and returns all of it, as the text writes it. Returns null when it is not there. */
export function findSentence(text: string, opening: unknown): string | null {
  if (typeof opening !== "string") return null;
  const words = opening.replace(new RegExp(`^[\\s${BULLETS}]+`), "").split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;

  const match = [words, ...OPENING_LENGTHS.map((length) => words.slice(0, length))]
    .map((some) => some.join(" "))
    .filter((some) => some.length <= MAX_SEARCH_LENGTH)
    .map((some) => text.match(getWordsPattern(some)))
    .find((found) => found !== null);
  if (!match) return null;

  const rest = text.slice((match.index ?? 0) + match[0].length);
  const isComplete = /[.!?;]$/.test(match[0]);
  const ending = isComplete ? "" : rest.slice(0, rest.search(SENTENCE_END));
  return (match[0] + ending).replace(/\s+/g, " ").trim();
}

/** Every bullet point in the text, whole and in order. */
export function findBulletPoints(text: string): string[] {
  const starts = text.matchAll(new RegExp(`(?:^|\\n)[ \\t]*[${BULLETS}]\\s+`, "gu"));
  return Array.from(starts, (start) => {
    const rest = text.slice(start.index + start[0].length);
    return rest.slice(0, rest.search(SENTENCE_END)).replace(/\s+/g, " ").trim();
  }).filter(Boolean);
}
