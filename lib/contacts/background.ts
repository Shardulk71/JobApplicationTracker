import { getShortCompanyName } from "../job/companyName.ts";
import type { ResumeInsight } from "../resume/resumeReading.ts";
import type { Job } from "../types.ts";
import { foldAccents } from "../utils/text.ts";

/** Where the user studied and worked, from their saved resume insights. */
export type Background = { schools: string[]; employers: string[] };

/** Longer lists make the search vague. The most recent come first. */
const MAX_EACH = 3;

export function getBackground(insights: ResumeInsight[] | null, { company }: Pick<Job, "company">): Background {
  const namesOf = (kind: ResumeInsight["kind"]) => {
    const names: string[] = [];
    for (const { kind: itsKind, organization } of insights ?? []) {
      if (itsKind !== kind || !organization) continue;
      if (!names.some((name) => isSameOrganization(name, organization))) names.push(organization);
    }
    return names;
  };
  return {
    schools: namesOf("degree").slice(0, MAX_EACH),
    // Everyone found works at this job's company, so having worked there too says nothing new.
    employers: namesOf("role").filter((name) => !isSameOrganization(name, company)).slice(0, MAX_EACH),
  };
}

export function hasBackground({ schools, employers }: Background) {
  return schools.length + employers.length > 0;
}

/**
 * Strict on purpose: "York University" is not "New York University". A profile may add a faculty or city,
 * as in "Rotman School of Management, University of Toronto", so each part is compared.
 */
export function isSameOrganization(profileName: string, userName: string) {
  const wanted = [userName, getUniversity(userName)].map(normalize).filter((name) => name !== "");
  return [profileName, ...splitName(profileName)].some((part) => wanted.includes(normalize(part)));
}

function splitName(name: string) {
  return name.split(/\s*[,()|–—]\s*|\s+-\s+/);
}

/**
 * The university in "Rotman School of Management, University of Toronto". Only when it comes last: what follows a
 * university can be a campus, and "University of California, Berkeley" is not the one in Davis.
 */
function getUniversity(name: string) {
  const parts = splitName(name).filter((part) => part !== "");
  const last = parts.at(-1) ?? "";
  return parts.length > 1 && /\buniversi/i.test(foldAccents(last)) ? last : "";
}

/** "The Birch Sample Canada Inc." becomes "birch sample". */
function normalize(name: string) {
  if (!name.trim()) return "";
  return foldAccents(getShortCompanyName({ company: name, location: "" }))
    .replace(/^the\s+/, "")
    .replace(/(?<=\S)\s+(?:canada|usa|uk|international|global)$/, "")
    .trim();
}
