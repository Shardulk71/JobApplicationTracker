import { parseJobLink } from "../job/jobLink.ts";
import type { PotentialContact, ContactMatch } from "../types.ts";

/** What someone has in common with the job or the user. The higher the number, the better the reason to write to them. */
const MATCH_WEIGHTS: Record<ContactMatch, number> = { company: 5, school: 4, sharedEmployer: 4, role: 3, pastCompany: 2, city: 1 };

const MAX_NAME_LENGTH = 100;
const MAX_ROLE_LENGTH = 150;

export type NewContact = Pick<PotentialContact, "name" | "role" | "profileUrl">;

/** The company and role are what the user searched for, so they affect only the order and are not shown. */
const COMMON_GROUND: Partial<Record<ContactMatch, string>> = {
  school: "Same school",
  sharedEmployer: "Same past company",
  city: "Same city",
};

/** What to tick for someone, such as "Same school". */
export function getCommonGround({ matches }: Pick<PotentialContact, "matches">) {
  return matches.flatMap((match) => COMMON_GROUND[match] ?? []);
}

/** The strongest reasons to write to someone, and what the first search looks for. */
export function hasSharedPast({ matches }: Pick<PotentialContact, "matches">) {
  return matches.includes("school") || matches.includes("sharedEmployer");
}

/** Saved people first, then those with the most in common. */
export function sortContacts(contacts: PotentialContact[]): PotentialContact[] {
  const score = ({ matches }: PotentialContact) => matches.reduce((total, match) => total + MATCH_WEIGHTS[match], 0);
  return [...contacts].sort(
    (a, b) => Number(b.isSaved) - Number(a.isSaved) || score(b) - score(a) || a.name.localeCompare(b.name),
  );
}

/** Checks a person the user typed in. */
export function parseNewContact(value: unknown): NewContact | { error: string } {
  const { name, role, profileUrl } = (value ?? {}) as Record<string, unknown>;
  if (typeof name !== "string" || typeof role !== "string") return { error: "Enter their name" };
  const cleanName = cleanText(name);
  const cleanRole = cleanText(role);
  if (!cleanName) return { error: "Enter their name" };
  if (cleanName.length > MAX_NAME_LENGTH) return { error: "This name is too long" };
  if (cleanRole.length > MAX_ROLE_LENGTH) return { error: "This role is too long" };

  const link = parseJobLink(profileUrl);
  if ("error" in link) return { error: "Enter a web address, such as linkedin.com/in/name, or leave the link empty" };
  return { name: cleanName, role: cleanRole || null, profileUrl: link.url && tidyProfileUrl(link.url) };
}

/** The same LinkedIn profile has several addresses. One form of it stops a person being listed twice. */
export function tidyProfileUrl(address: string) {
  const url = new URL(address);
  if (!/(?:^|\.)linkedin\.com$/.test(url.hostname)) return address;
  return `https://www.linkedin.com${url.pathname.replace(/\/+$/, "")}`;
}

export function cleanText(text: string) {
  return text.replace(/\s+/g, " ").trim();
}
