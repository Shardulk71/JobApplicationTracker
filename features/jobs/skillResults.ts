import { CheckIcon, CloseIcon, HalfIcon } from "@/components/ui/icons/icons";
import type { SkillResult } from "@/lib/match";
import type { Tone } from "@/theme/tone";

type SkillResultDetails = {
  Icon: typeof CheckIcon;
  label: string;
  /** For tight spaces, such as table columns and toggles. */
  shortLabel: string;
  tone: Tone;
};

export const SKILL_RESULTS: Record<SkillResult, SkillResultDetails> = {
  has: { Icon: CheckIcon, label: "Has it", shortLabel: "Has it", tone: "tertiary" },
  partly: { Icon: HalfIcon, label: "Partly has it", shortLabel: "Partly", tone: "secondary" },
  missing: { Icon: CloseIcon, label: "Missing", shortLabel: "Missing", tone: "neutral" },
};
