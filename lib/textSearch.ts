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
