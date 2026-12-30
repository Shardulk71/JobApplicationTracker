import { getPastedTextError } from "../utils/pastedText.ts";

/** Far longer than a real resume, but short enough for the AI to read quickly. */
const MAX_RESUME_LENGTH = 20_000;

export function getResumeError(text: unknown) {
  return getPastedTextError(text, "your resume", MAX_RESUME_LENGTH);
}
