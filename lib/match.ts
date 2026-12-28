export type SkillResult = "has" | "partly" | "missing";

export type Skill = {
  name: string;
  mustHave: boolean;
  result: SkillResult;
};

const RESULT_POINTS: Record<SkillResult, number> = { has: 1, partly: 0.5, missing: 0 };

/** Must-have skills count double; nice-to-have skills count once. */
export function getSkillWeight(skill: Pick<Skill, "mustHave">) {
  return skill.mustHave ? 2 : 1;
}

/** "Match with this job post", from 0 to 100. Returns null when there are no skills to score. */
export function calculateMatch(skills: Skill[]): number | null {
  if (skills.length === 0) return null;

  let earned = 0;
  let possible = 0;
  for (const skill of skills) {
    const weight = getSkillWeight(skill);
    earned += weight * RESULT_POINTS[skill.result];
    possible += weight;
  }
  return Math.round((earned / possible) * 100);
}
