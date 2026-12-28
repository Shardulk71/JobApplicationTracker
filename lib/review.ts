import type { Skill } from "./match.ts";
import type { Job } from "./types.ts";

/** Listed in the order shown on the review screen. */
export const REVIEW_FIELDS = ["title", "company", "location", "salary", "workplace", "deadline"] as const;

export type ReviewField = (typeof REVIEW_FIELDS)[number];

/** The job details as text the user can edit. Blank means "not confirmed". */
export type ReviewDetails = Record<ReviewField, string>;

/** A skill being checked, with what was first read so corrections can be told apart. Null when the user added it. */
export type ReviewSkill = Skill & { original: Skill | null };

export function getReviewDetails(job: Job): ReviewDetails {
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
