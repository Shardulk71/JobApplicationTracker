import Chip from "@mui/material/Chip";
import clsx from "clsx";
import { CheckIcon, CloseIcon, HalfIcon } from "@/components/ui/icons/icons";
import { getSkillWeight, type Skill } from "@/lib/match";
import type { Tone } from "@/theme/tone";
import styles from "./SkillTag.module.css";

const RESULTS = {
  has: { Icon: CheckIcon, label: "Has it", tone: "tertiary" },
  partly: { Icon: HalfIcon, label: "Partly has it", tone: "secondary" },
  missing: { Icon: CloseIcon, label: "Missing", tone: "neutral" },
} as const satisfies Record<Skill["result"], { Icon: typeof CheckIcon; label: string; tone: Tone }>;

type SkillTagProps = {
  skill: Skill;
  className?: string;
};

/** Shows a skill with its result icon and weight. Used where the match is explained. */
export function SkillTag({ skill, className }: SkillTagProps) {
  const { Icon, label, tone } = RESULTS[skill.result];

  return (
    <Chip
      data-tone={tone}
      icon={<Icon className={styles.icon} aria-hidden={false} titleAccess={label} />}
      label={`${skill.name} (${getSkillWeight(skill)}×)`}
      className={clsx(styles.skillTag, className)}
    />
  );
}

type CompactSkillTagProps = {
  skill: Pick<Skill, "name" | "result">;
  className?: string;
};

/** Short version for previews. Missing skills are marked as a gap. */
export function CompactSkillTag({ skill, className }: CompactSkillTagProps) {
  const isGap = skill.result === "missing";

  return (
    <Chip
      data-tone={isGap ? "secondary" : RESULTS[skill.result].tone}
      label={isGap ? `Gap: ${skill.name}` : skill.name}
      className={clsx(styles.skillTag, styles.compact, className)}
    />
  );
}
