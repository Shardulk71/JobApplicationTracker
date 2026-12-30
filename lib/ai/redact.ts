import { escapeForPattern } from "../utils/textSearch.ts";

/**
 * Removes contact details before text goes to the AI. Patterns cannot catch everything,
 * so the user also reads the result before agreeing to send it.
 */

export type Redaction = {
  text: string;
  /** How many details were removed. */
  count: number;
};

// Lengths are limited so a very long pasted word cannot make these slow.
const PATTERNS: [label: string, pattern: RegExp][] = [
  ["email", /[\w.+-]{1,64}@[\w-]{1,63}(?:\.[\w-]{1,63}){1,4}/g],
  [
    "link",
    /(?:https?:\/\/|\bwww\.)[^\s<>()|,]{1,300}|\b(?:[a-z]{2,3}\.)?(?:linkedin|github|gitlab|behance|dribbble)\.(?:com|net)(?:\/[^\s<>()|,]{0,300})?/gi,
  ],
  ["phone", /(?<![\w-])(?:\+?\d{1,3}[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}(?![\w-])|\+\d[\d ().-]{7,18}\d/g],
  ["ID number", /\b(?:\d{3}[ -]\d{3}[ -]\d{3}|\d{3}-\d{2}-\d{4})\b/g],
  ["birth date", /\b(?:date of birth|birth ?date|d\.?o\.?b\.?)[ \t]*[:–-][^\n]{1,40}/gi],
  [
    "address",
    /\b\d{1,6} (?:(?:\p{Lu}[\p{L}.'-]{0,30}|\d{1,3}(?:st|nd|rd|th)) ){1,4}(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Crt|Crescent|Cres|Way|Place|Pl|Terrace|Trail|Parkway|Pkwy)\b\.?(?:,? (?:Apt|Suite|Unit|#)\.? ?[\w-]{1,10})?/gu,
  ],
  ["postal code", /\b[A-Z]\d[A-Z][ -]?\d[A-Z]\d\b|(?<=\b[A-Z]{2} )\d{5}(?:-\d{4})?\b/g],
];

/** Removes emails, links, phone numbers and addresses, plus the user's name when it is known. */
export function redactContactDetails(text: string, name?: string | null): Redaction {
  let count = 0;
  const remove = (source: string, label: string, pattern: RegExp) =>
    source.replace(pattern, () => {
      count += 1;
      return `[${label} removed]`;
    });

  let result = text;
  for (const [label, pattern] of PATTERNS) result = remove(result, label, pattern);

  const nameParts = name?.trim().split(/\s+/).map(escapeForPattern) ?? [];
  // A single word such as "Grace" or "Will" could also be an ordinary word.
  if (nameParts.length > 1) {
    const first = nameParts[0];
    const last = nameParts[nameParts.length - 1];
    // Allows a middle name or initial.
    const fullName = `(?<![\\p{L}\\p{N}])${first}[ \\t]+(?:[\\p{L}.'-]{1,30}[ \\t]+)?${last}(?![\\p{L}\\p{N}])`;
    result = remove(result, "name", new RegExp(fullName, "giu"));
  }
  return { text: result, count };
}

/** Also removes a first line that looks like a name, because resumes usually start with one. */
export function redactResume(text: string, name?: string | null): Redaction {
  const { text: result, count } = redactContactDetails(text, name);
  const looksLikeName = /^\s*(?!(?:Resume|Curriculum|Professional|Work)\b)\p{Lu}[\p{L}.'-]*(?:[ \t]+\p{Lu}[\p{L}.'-]*){1,3}(?=[ \t]*(?:\n|$|[|,·•[]))/u;
  if (!looksLikeName.test(result)) return { text: result, count };
  return { text: result.replace(looksLikeName, "[name removed]"), count: count + 1 };
}
