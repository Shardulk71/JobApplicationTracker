import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { KIND_DETAILS } from "@/features/jobs/skillKinds";
import { countUnanswered, type SkillKind, type SkillResult } from "@/lib/job/match";
import type { ReviewSkill } from "@/lib/job/review";
import { SkillRow } from "./SkillRow";
import styles from "./SkillGroup.module.css";

/** Responsibilities are long, so only the first few show until the user asks for the rest. */
const SHORT_LIST_LENGTH = 3;

type SkillGroupProps = {
  kind: SkillKind;
  skills: ReviewSkill[];
  /** Says "Not in resume" on blank items. False when no resume was used. */
  showsMissing: boolean;
  showsAll: boolean;
  onShowAll: () => void;
  onMarkRestYes: () => void;
  onAdd: () => void;
  onEdit: (skill: ReviewSkill) => void;
  onAnswer: (skill: ReviewSkill, result: SkillResult) => void;
};

/** One kind of thing the job asks for, such as skills, under one question. */
export function SkillGroup({
  kind,
  skills,
  showsMissing,
  showsAll,
  onShowAll,
  onMarkRestYes,
  onAdd,
  onEdit,
  onAnswer,
}: SkillGroupProps) {
  const { label, question } = KIND_DETAILS[kind];
  // Hiding a single row would not save any space.
  const isShortened = kind === "responsibility" && !showsAll && skills.length > SHORT_LIST_LENGTH + 1;
  const visible = isShortened ? skills.slice(0, SHORT_LIST_LENGTH) : skills;
  const hidden = skills.slice(visible.length);
  const hiddenBlanks = countUnanswered(hidden);

  return (
    <div className={styles.skillGroup}>
      <div className={styles.header}>
        <Typography variant="overline" component="h3" color="textSecondary" className={styles.question}>
          {label} {skills.length > 1 && `(${skills.length})`} · {question}
        </Typography>
        {kind === "skill" && countUnanswered(skills) > 1 && (
          <Button variant="text" size="small" onClick={onMarkRestYes}>
            Mark the Rest Yes
          </Button>
        )}
        <Button variant="text" size="small" onClick={onAdd}>
          + Add Item
        </Button>
      </div>
      <ul className={styles.items}>
        {visible.map((skill) => (
          <SkillRow
            key={skill.name}
            skill={skill}
            question={question}
            showsMissing={showsMissing && skill.original !== null}
            onAnswer={(result) => onAnswer(skill, result)}
            onEdit={() => onEdit(skill)}
          />
        ))}
      </ul>
      {isShortened && (
        <div className={styles.more}>
          <Typography variant="body2" color="textSecondary">
            {hidden.length} more from the job post
            {hiddenBlanks > 0 && `, ${hiddenBlanks} to answer`}
          </Typography>
          <Button variant="text" size="small" onClick={onShowAll}>
            Show All {skills.length}
          </Button>
        </div>
      )}
    </div>
  );
}
