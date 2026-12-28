import { toPercent } from "./percent.ts";

export const SKILL_RESULTS = ["has", "partly", "missing"] as const;

export type SkillResult = (typeof SKILL_RESULTS)[number];

/** Listed in the order shown. "years" is a number of years asked for, such as "3+ years in analytics". */
export const SKILL_KINDS = ["skill", "years", "responsibility"] as const;

export type SkillKind = (typeof SKILL_KINDS)[number];

/** Something the job asks for, compared with the user's resume. */
export type Skill = {
  /** Left out means "skill". */
  kind?: SkillKind;
  name: string;
  mustHave: boolean;
  /** Null means "not confirmed": the user still has to answer. */
  result: SkillResult | null;
  /** The part of the user's resume behind the result. Left out when there is none. */
  proof?: string;
};

export function getSkillsOfKind<Item extends Skill>(skills: Item[], kind: SkillKind): Item[] {
  return skills.filter((skill) => (skill.kind ?? "skill") === kind);
}

/** How many items the user still has to answer. */
export function countUnanswered(skills: Skill[]) {
  return skills.filter((skill) => skill.result === null).length;
}

const RESULT_POINTS: Record<SkillResult, number> = { has: 1, partly: 0.5, missing: 0 };

/** Must-haves count double, including required years. Nice-to-haves and responsibilities count once. */
function getSkillWeight(skill: Pick<Skill, "mustHave">) {
  return skill.mustHave ? 2 : 1;
}

/** The points behind the score. Never show them to the user. */
export function getMatchPoints(skills: Skill[]) {
  let earned = 0;
  let possible = 0;
  for (const skill of skills) {
    const weight = getSkillWeight(skill);
    if (skill.result) earned += weight * RESULT_POINTS[skill.result];
    possible += weight;
  }
  return { earned, possible };
}

/** The score while some items are still blank. Blanks earn nothing yet. Null until something is answered. */
export function calculateMatchSoFar(skills: Skill[]): number | null {
  if (countUnanswered(skills) === skills.length) return null;
  const { earned, possible } = getMatchPoints(skills);
  return toPercent(earned, possible);
}

/** "Match with this job post", from 0 to 100. Returns null when there are no skills, or some are not confirmed. */
export function calculateMatch(skills: Skill[]): number | null {
  if (countUnanswered(skills) > 0) return null;
  const { earned, possible } = getMatchPoints(skills);
  return possible === 0 ? null : toPercent(earned, possible);
}

/** A line from the resume that supports a "yes". Years are left out, because their proof is a sum, not a quote. */
export function findBestProof(skills: Skill[]): string | null {
  return skills.find(({ kind, result, proof }) => kind !== "years" && result === "has" && proof)?.proof ?? null;
}
