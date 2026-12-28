export type SkillResult = "has" | "partly" | "missing";

export type Skill = {
  name: string;
  mustHave: boolean;
  result: SkillResult;
  /** The part of the user's resume behind the result. Left out when there is none. */
  proof?: string;
};

const RESULT_POINTS: Record<SkillResult, number> = { has: 1, partly: 0.5, missing: 0 };

/** Must-have skills count double; nice-to-have skills count once. */
export function getSkillWeight(skill: Pick<Skill, "mustHave">) {
  return skill.mustHave ? 2 : 1;
}

/** The points behind the score, so the page can show how it was worked out. */
export function getMatchPoints(skills: Skill[]) {
  let earned = 0;
  let possible = 0;
  for (const skill of skills) {
    const weight = getSkillWeight(skill);
    earned += weight * RESULT_POINTS[skill.result];
    possible += weight;
  }
  return { earned, possible };
}

/** "Match with this job post", from 0 to 100. Returns null when there are no skills to score. */
export function calculateMatch(skills: Skill[]): number | null {
  const { earned, possible } = getMatchPoints(skills);
  return possible === 0 ? null : Math.round((earned / possible) * 100);
}
