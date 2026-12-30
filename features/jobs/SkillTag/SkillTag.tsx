// Chip checks the icon it is given, which can fail when a server component creates that icon.
"use client";

import Chip from "@mui/material/Chip";
import clsx from "clsx";
import { getSkillResult } from "@/features/jobs/skillResults";
import type { Skill } from "@/lib/job/match";
import styles from "./SkillTag.module.css";

type SkillTagProps = {
  skill: Skill;
  className?: string;
};

/** Shows a skill with its result icon. Used where the match is explained. */
export function SkillTag({ skill, className }: SkillTagProps) {
  const { Icon, label, tone } = getSkillResult(skill.result);

  return (
    <Chip
      data-tone={tone}
      icon={<Icon className={styles.icon} aria-hidden={false} titleAccess={label} />}
      label={skill.name}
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
      data-tone={isGap ? "secondary" : getSkillResult(skill.result).tone}
      label={isGap ? `Gap: ${skill.name}` : skill.name}
      className={clsx(styles.skillTag, styles.compact, className)}
    />
  );
}
