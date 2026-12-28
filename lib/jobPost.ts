import { getPastedTextError } from "./pastedText.ts";

/** Matches the limit on full_description in the database. */
const MAX_POST_LENGTH = 50_000;

export function getPostError(text: unknown) {
  return getPastedTextError(text, "the job post", MAX_POST_LENGTH);
}

/**
 * Drops the part of a LinkedIn page that names people the user could contact, so it is not sent to the AI.
 * Does nothing unless both headings are there, so a job post is never cut short.
 */
export function removeSuggestedPeople(post: string): string {
  return post.replace(/^[ \t]*(?:People you can reach out to|Meet the hiring team)[ \t]*\n[\s\S]*?(?=^[ \t]*About the job[ \t]*$)/im, "");
}
