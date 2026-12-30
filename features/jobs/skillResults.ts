import { CheckIcon, CloseIcon, HalfIcon, HelpIcon } from "@/components/ui/icons/icons";
import { SKILL_RESULTS, type SkillResult } from "@/lib/job/match";
import type { Tone } from "@/theme/tone";

type SkillResultDetails = {
  Icon: typeof CheckIcon;
  label: string;
  tone: Tone;
};

const UNCONFIRMED: SkillResultDetails = {
  Icon: HelpIcon,
  label: "Not answered yet",
  tone: "neutral",
};

const RESULT_DETAILS: Record<SkillResult, SkillResultDetails & { answer: string }> = {
  has: { Icon: CheckIcon, label: "You have this", answer: "Yes", tone: "tertiary" },
  partly: { Icon: HalfIcon, label: "You have some of this", answer: "Somewhat", tone: "amber" },
  missing: { Icon: CloseIcon, label: "You do not have this", answer: "No", tone: "error" },
};

export function getSkillResult(result: SkillResult | null) {
  return result ? RESULT_DETAILS[result] : UNCONFIRMED;
}

/** Answers to the question in KIND_DETAILS. */
export const RESULT_OPTIONS = SKILL_RESULTS.map((value) => ({
  value,
  label: RESULT_DETAILS[value].answer,
}));
