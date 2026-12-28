/** Matches the limit on full_description in the database. */
const MAX_POST_LENGTH = 50_000;

/** Says what is wrong with a pasted job post, or returns undefined when it can be used. */
export function getPostError(text: string): string | undefined {
  if (!text.trim()) return "Paste the job post first";
  if (text.trim().length > MAX_POST_LENGTH) return "This is too long. Paste only the job post";
  return undefined;
}
