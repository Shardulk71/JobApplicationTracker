"use client";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { AddIcon, EditIcon } from "@/components/ui/icons/icons";
import { MatchRing } from "@/components/ui/MatchRing/MatchRing";
import { DetailSection } from "@/features/jobDetails/DetailSection/DetailSection";
import { SKILL_RESULTS } from "@/features/jobs/skillResults";
import { calculateMatch, getMatchPoints, getSkillWeight, type Skill } from "@/lib/match";
import { getSkillNote, type ReviewSkill } from "@/lib/review";
import { SkillDialog } from "./SkillDialog";
import styles from "./SkillReview.module.css";

type SkillReviewProps = {
  skills: ReviewSkill[];
  onChange: (skills: ReviewSkill[]) => void;
};

/** The match score with every skill behind it. Correcting a skill updates the score. */
export function SkillReview({ skills, onChange }: SkillReviewProps) {
  const [editing, setEditing] = useState<ReviewSkill | "new" | null>(null);
  const editedSkill = editing === "new" ? null : editing;
  const match = calculateMatch(skills);
  const { earned, possible } = getMatchPoints(skills);

  function saveSkill(skill: Skill) {
    onChange(
      editedSkill
        ? skills.map((current) => (current === editedSkill ? { ...editedSkill, ...skill } : current))
        : [...skills, { ...skill, original: null }],
    );
    setEditing(null);
  }

  function removeSkill() {
    onChange(skills.filter((skill) => skill !== editedSkill));
    setEditing(null);
  }

  return (
    <DetailSection
      title="Match With This Job Post"
      description={
        match === null
          ? "Add a skill to see your match"
          : `${earned} of ${possible} points. Updates when you correct a skill`
      }
      leading={match !== null && <MatchRing value={match} />}
    >
      <ul className={styles.skills}>
        {skills.map((skill) => {
          const { Icon, shortLabel, tone } = SKILL_RESULTS[skill.result];
          return (
            <li key={skill.name} data-tone={tone} className={styles.skill}>
              <Icon className={styles.resultIcon} />
              <div className={styles.content}>
                <strong className={styles.name}>{skill.name}</strong>
                <Typography variant="body2" color="textSecondary">
                  {getSkillNote(skill)}
                </Typography>
              </div>
              <Typography variant="overline" component="span" color="textSecondary">
                {skill.mustHave ? "Must have" : "Nice to have"} {getSkillWeight(skill)}×
              </Typography>
              <span className={styles.result}>{shortLabel}</span>
              <IconButton
                aria-label={`Correct ${skill.name}`}
                onClick={() => setEditing(skill)}
                className={styles.edit}
              >
                <EditIcon className={styles.editIcon} />
              </IconButton>
            </li>
          );
        })}
      </ul>
      <Button
        variant="neutral"
        size="small"
        startIcon={<AddIcon />}
        onClick={() => setEditing("new")}
        className={styles.add}
      >
        Add Skill
      </Button>
      {editing && (
        <SkillDialog
          skill={editedSkill}
          otherSkills={skills.filter((skill) => skill !== editedSkill)}
          onSave={saveSkill}
          onRemove={removeSkill}
          onClose={() => setEditing(null)}
        />
      )}
    </DetailSection>
  );
}
