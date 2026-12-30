import { getShortCompanyName } from "../job/companyName.ts";
import { parseJobLink } from "../job/jobLink.ts";
import type { ContactMatch, Job } from "../types.ts";
import { foldAccents, joinParts } from "../utils/text.ts";
import { getWordsPattern } from "../utils/textSearch.ts";
import { hasBackground, isSameOrganization, type Background } from "./background.ts";
import { cleanText, hasSharedPast, tidyProfileUrl, type NewContact } from "./potentialContact.ts";

/**
 * Finds people to talk to about a job. Exa answers inside the app.
 * LinkedIn is a link the user opens, because it does not let an app read its results.
 */

const MAX_QUERY_LENGTH = 200;
const LEVELS = /^(?:senior|sr\.?|junior|jr\.?|lead|staff|principal|associate|intermediate)\s+(?=\S)/i;

type Target = Pick<Job, "title" | "company" | "location">;
/** "shared" is people who have a school or past employer in common with the user. */
export type SearchScope = "shared" | "everyone";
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
export function getContactQuery(job: Target) {
  const role = joinParts([getBaseRole(job.title), getShortCompanyName(job)], " at ");
  return joinParts([role, getCity(job.location)], ", ").slice(0, MAX_QUERY_LENGTH);
}

/**
 * Search sites look for every word, so the ones that only make a sentence are left out.
 * Any one of the user's schools and past employers is enough, because someone rarely shares them all.
 */
function getKeywords(query: string, { schools, employers }: Background, scope: SearchScope) {
  const words = cleanText(query.replace(/,/g, " ").replace(/\s+at\s+/gi, " "));
  const places = scope === "shared" ? [...schools, ...employers].map((place) => `"${place.replace(/"/g, "")}"`) : [];
  if (places.length === 0) return words;
  return cleanText(`${words} ${places.length === 1 ? places[0] : `(${places.join(" OR ")})`}`);
}

export function getLinkedInSearchUrl(query: string, background: Background, scope: SearchScope) {
  return `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(getKeywords(query, background, scope))}`;
}

/** Only public profiles, because the words alone mostly find job posts. */
export function getGoogleSearchUrl(query: string, background: Background, scope: SearchScope) {
  return `https://www.google.com/search?q=${encodeURIComponent(`site:linkedin.com/in ${getKeywords(query, background, scope)}`)}`;
}

/**
 * What to ask Exa. Returns null when the words cannot be searched for.
 * Schools and employers are separate searches, because someone rarely has both in common.
 * Schools are also searched with only the company, because a role and city leave out many people from the same school.
 */
export function getContactSearches(query: unknown, job: Pick<Job, "company" | "location">, { schools, employers }: Background, scope: SearchScope) {
  if (typeof query !== "string") return null;
  const words = cleanText(query);
  if (!words || words.length > MAX_QUERY_LENGTH) return null;

  const studied = `studied at ${schools.join(" or ")}`;
  const shared = [
    schools.length > 0 && `${words}, ${studied}`,
    schools.length > 0 && `${getShortCompanyName(job)}, ${studied}`,
    employers.length > 0 && `${words}, previously worked at ${employers.join(" or ")}`,
  ].filter((search) => search !== false);
  // Without a resume there is nothing to have in common, so everyone is searched.
  const searches = scope === "shared" && shared.length > 0 ? shared : [words];
  return searches.map((search) => ({ query: search, category: "people", numResults: 10 }));
}

/**
 * Puts the answers of several searches in one list, each person once. Keeps people whose profile says they work or
 * worked at the company and, for "shared", who also have a school or past employer in common with the user.
 * Returns null when no answer is in the format we expect.
 */
export function parseContacts(answers: unknown[], job: Target, background: Background, scope: SearchScope): FoundContact[] | null {
  const lists = answers.map((answer) => (answer as { results?: unknown } | null)?.results).filter(Array.isArray);
  if (lists.length === 0) return null;

  const isCompany = getMatcher(getShortCompanyName(job));
  const isRole = getMatcher(getBaseRole(job.title));
  const isCity = getMatcher(getCity(job.location));
  const isOneOf = (name: unknown, names: string[]) =>
    typeof name === "string" && names.some((wanted) => isSameOrganization(name, wanted));
  const needsSharedPast = scope === "shared" && hasBackground(background);

  const contacts = new Map<string, FoundContact>();
  for (const result of lists.flat()) {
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
    const schools = asList(contact.educationHistory).map((item) => asRecord(asRecord(item).institution).name);
    if (schools.some((name) => isOneOf(name, background.schools))) matches.push("school");
    if (positions.some(({ company }) => isOneOf(company, background.employers))) matches.push("sharedEmployer");
    if (isCity(contact.location)) matches.push("city");

    if (needsSharedPast && !hasSharedPast({ matches })) continue;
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
