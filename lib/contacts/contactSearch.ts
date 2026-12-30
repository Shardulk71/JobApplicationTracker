import { getShortCompanyName } from "../job/companyName.ts";
import { parseJobLink } from "../job/jobLink.ts";
import type { Job, ContactMatch, Profile } from "../types.ts";
import { foldAccents, joinParts } from "../utils/text.ts";
import { getWordsPattern } from "../utils/textSearch.ts";
import { cleanText, tidyProfileUrl, type NewContact } from "./potentialContact.ts";

/**
 * Finds people to talk to about a job. One set of words is used for all three searches.
 * Exa answers inside the app. Google and LinkedIn are links the user opens, because neither lets an app read its results.
 */

const MAX_QUERY_LENGTH = 200;
const LEVELS = /^(?:senior|sr\.?|junior|jr\.?|lead|staff|principal|associate|intermediate)\s+(?=\S)/i;

type Target = Pick<Job, "title" | "company" | "location">;
export type FoundContact = NewContact & { matches: ContactMatch[] };

/** "Senior Product Manager, Billing" becomes "Product Manager". */
export function getBaseRole(title: string) {
  let role = cleanText(title).split(/\s*[,(|–—]\s*|\s+-\s+/)[0];
  while (LEVELS.test(role)) role = role.replace(LEVELS, "");
  return role;
}

/** Null when the job has no place, such as a remote one. */
function getCity(location: string) {
  const city = location.split(",")[0].trim();
  return city && !/^(?:remote|hybrid)\b/i.test(city) ? city : null;
}

/** What the search box starts with. The user can change it. */
export function getContactQuery(job: Target, { school }: Pick<Profile, "school">) {
  const role = joinParts([getBaseRole(job.title), getShortCompanyName(job)], " at ");
  return joinParts([role, getCity(job.location), school], ", ").slice(0, MAX_QUERY_LENGTH);
}

/** LinkedIn and Google look for every word, so the ones that only make a sentence are left out. */
export function getSearchLinks(query: string) {
  const words = cleanText(query.replace(/,/g, " ").replace(/\s+at\s+/gi, " "));
  return {
    google: `https://www.google.com/search?q=${encodeURIComponent(`site:linkedin.com/in ${words}`)}`,
    linkedIn: `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(words)}`,
  };
}

/** Returns null when the words cannot be searched for. */
export function getContactSearch(query: unknown) {
  if (typeof query !== "string") return null;
  const words = cleanText(query);
  if (!words || words.length > MAX_QUERY_LENGTH) return null;
  return { query: words, category: "people", numResults: 10 };
}

/**
 * Keeps people whose profile says they work or worked at the company, with what they have in common with the user.
 * Returns null when the answer is not in the format we expect.
 */
export function parseContacts(answer: unknown, job: Target, { school }: Pick<Profile, "school">): FoundContact[] | null {
  const results = (answer as { results?: unknown } | null)?.results;
  if (!Array.isArray(results)) return null;

  const isCompany = getMatcher(getShortCompanyName(job));
  const isRole = getMatcher(getBaseRole(job.title));
  const isCity = getMatcher(getCity(job.location));
  const isSchool = getMatcher(school);

  const contacts = new Map<string, FoundContact>();
  for (const result of results) {
    const { url, entities } = asRecord(result);
    const contact = asRecord(asRecord(asList(entities)[0]).properties);
    const link = parseJobLink(url);
    if (!("url" in link) || !link.url || typeof contact.name !== "string" || !cleanText(contact.name)) continue;

    const positions = asList(contact.workHistory).map((item) => {
      const { title, company, dates } = asRecord(item);
      return { title, company: asRecord(company).name, isCurrent: !asRecord(dates).to };
    });
    const atCompany = positions.filter(({ company }) => isCompany(company));
    if (atCompany.length === 0) continue;
    const position = atCompany.find(({ isCurrent }) => isCurrent) ?? atCompany[0];
    // For someone who left, the role shown is what they do now.
    const now = position.isCurrent ? position : positions.find(({ isCurrent }) => isCurrent);
    const role = typeof now?.title === "string" ? cleanText(now.title) : null;

    const matches: ContactMatch[] = [position.isCurrent ? "company" : "pastCompany"];
    if (isRole(position.title)) matches.push("role");
    if (asList(contact.educationHistory).some((item) => isSchool(asRecord(asRecord(item).institution).name))) matches.push("school");
    if (isCity(contact.location)) matches.push("city");

    const profileUrl = tidyProfileUrl(link.url);
    contacts.set(profileUrl, { name: cleanText(contact.name), role: role || null, profileUrl, matches });
  }
  return [...contacts.values()];
}

/** Ignores accents and matches whole words. Nothing matches when there is nothing to look for. */
function getMatcher(words: string | null) {
  const pattern = words?.trim() ? getWordsPattern(foldAccents(words)) : null;
  return (text: unknown) => typeof text === "string" && pattern !== null && pattern.test(foldAccents(text));
}

function asRecord(value: unknown) {
  return (value ?? {}) as Record<string, unknown>;
}

function asList(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}
