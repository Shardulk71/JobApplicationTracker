/** Says what is wrong with text the user pasted, or returns undefined when it can be used. */
export function getPastedTextError(text: unknown, name: string, maxLength: number): string | undefined {
  if (typeof text !== "string" || !text.trim()) return `Paste ${name} first`;
  if (text.trim().length > maxLength) return `This is too long. Paste only ${name}`;
  return undefined;
}

/** Removes the null character, which PostgreSQL cannot store, and Windows line endings. */
export function cleanPastedText(text: string) {
  return text.replaceAll("\0", "").replaceAll("\r\n", "\n").trim();
}
