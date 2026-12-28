import type { Skill, SkillResult } from "./match.ts";
import type { Job } from "./types.ts";

/** Listed in the order shown on the review screen. */
export const REVIEW_FIELDS = ["title", "company", "location", "salary", "workplace", "deadline"] as const;

export type ReviewField = (typeof REVIEW_FIELDS)[number];

/** The job details as text the user can edit. Blank means "not confirmed". */
export type ReviewDetails = Record<ReviewField, string>;

/** A skill being checked, with what was first read so corrections can be told apart. Null when the user added it. */
export type ReviewSkill = Skill & { original: Skill | null };

export function getReviewDetails(job: Pick<Job, ReviewField>): ReviewDetails {
  return {
    title: job.title,
    company: job.company,
    location: job.location,
    salary: job.salary,
    workplace: job.workplace ?? "",
    deadline: job.deadline ?? "",
  };
}

export function getFieldsToCheck(details: ReviewDetails): ReviewField[] {
  return REVIEW_FIELDS.filter((field) => !details[field].trim());
}

/** Explains a result. Resume proof is dropped once the user changes the result, because it no longer supports it. */
export function getSkillNote({ name, result, original }: ReviewSkill): string {
  if (!original) return "Added by you";
  if (name !== original.name || result !== original.result) return "Corrected by you";
  return original.proof ?? (result === "missing" ? "Not found in your resume" : "Resume proof not confirmed");
}

/** Counting the same skill twice would skew the match score. */
export function hasSkillNamed(skills: Skill[], name: string): boolean {
  const normalize = (text: string) => text.trim().toLowerCase();
  return skills.some((skill) => normalize(skill.name) === normalize(name));
}

export type ReviewInput = { details: ReviewDetails; skills: Skill[] };

const MAX_TEXT_LENGTH = 300;
const MAX_SKILLS = 100;
const RESULTS: readonly unknown[] = ["has", "partly", "missing"] satisfies SkillResult[];

function readText(value: unknown): string | null {
  return typeof value === "string" && value.trim().length <= MAX_TEXT_LENGTH ? value.trim() : null;
}

/**
 * Checks what the browser sent before it is saved, because anyone can call a server action directly.
 * Returns null when it is not valid. Resume proof is ignored: only the server may set it.
 */
export function parseReview(input: unknown): ReviewInput | null {
  const { details, skills } = (input ?? {}) as { details?: Record<string, unknown>; skills?: unknown };
  if (!details || !Array.isArray(skills) || skills.length > MAX_SKILLS) return null;

  const cleanDetails = {} as ReviewDetails;
  for (const field of REVIEW_FIELDS) {
    const text = readText(details[field]);
    if (text === null) return null;
    cleanDetails[field] = text;
  }
  if (!cleanDetails.title || !cleanDetails.company) return null;

  const cleanSkills: Skill[] = [];
  for (const skill of skills as Partial<Skill>[]) {
    const name = readText(skill?.name);
    if (!name || typeof skill.mustHave !== "boolean" || !RESULTS.includes(skill.result)) return null;
    if (hasSkillNamed(cleanSkills, name)) return null;
    cleanSkills.push({ name, mustHave: skill.mustHave, result: skill.result as SkillResult });
  }
  return { details: cleanDetails, skills: cleanSkills };
}
