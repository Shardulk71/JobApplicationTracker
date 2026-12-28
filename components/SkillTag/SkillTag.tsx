import Chip from "@mui/material/Chip";
import { CheckIcon, CloseIcon, HalfIcon } from "@/components/icons/icons";
import { getSkillWeight, type Skill } from "@/lib/match";
import styles from "./SkillTag.module.css";

const RESULTS = {
  has: { Icon: CheckIcon, label: "Has it" },
  partly: { Icon: HalfIcon, label: "Partly has it" },
  missing: { Icon: CloseIcon, label: "Missing" },
} as const;

/** Shows a skill with its result icon and weight. Used where the match is explained. */
export function SkillTag({ skill }: { skill: Skill }) {
  const { Icon, label } = RESULTS[skill.result];

  return (
    <Chip
      className={`${styles.root} ${styles[skill.result]}`}
      icon={<Icon className={styles.icon} aria-hidden={false} titleAccess={label} />}
      label={`${skill.name} (${getSkillWeight(skill)}×)`}
    />
  );
}

/** Short version for previews. Missing skills are marked as a gap. */
export function CompactSkillTag({ skill }: { skill: Pick<Skill, "name" | "result"> }) {
  const isGap = skill.result === "missing";

  return (
    <Chip
      className={`${styles.root} ${styles.compact} ${isGap ? styles.gap : styles[skill.result]}`}
      label={isGap ? `Gap: ${skill.name}` : skill.name}
    />
  );
}
