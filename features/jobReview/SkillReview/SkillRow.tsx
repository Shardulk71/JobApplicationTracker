import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { EditIcon } from "@/components/ui/icons/icons";
import { SegmentedControl } from "@/components/ui/SegmentedControl/SegmentedControl";
import { getSkillResult, RESULT_OPTIONS } from "@/features/jobs/skillResults";
import type { SkillResult } from "@/lib/match";
import { getResumeProof, type ReviewSkill } from "@/lib/review";
import styles from "./SkillRow.module.css";

type SkillRowProps = {
  skill: ReviewSkill;
  question: string;
  /** Says "Not in resume" on blank items. False when no resume was used, because it would be on every row. */
  showsMissing: boolean;
  onAnswer: (result: SkillResult) => void;
  onEdit: () => void;
};

/** One thing the job asks for, with the user's answer. */
export function SkillRow({ skill, question, showsMissing, onAnswer, onEdit }: SkillRowProps) {
  const proof = getResumeProof(skill);
  const isBlank = skill.result === null;

  return (
    <li data-tone={getSkillResult(skill.result).tone} data-unanswered={isBlank || undefined} className={styles.skillRow}>
      <Typography className={styles.name}>
        <span className={styles.nameText}>{skill.name}</span>
        {proof && (
          <Tooltip describeChild title={`“${proof}”`} enterTouchDelay={0}>
            <ButtonBase className={styles.proof}>In resume</ButtonBase>
          </Tooltip>
        )}
        {isBlank && showsMissing && (
          <span data-tone="secondary" className={styles.missing}>
            Not in resume, select your level
          </span>
        )}
      </Typography>
      <IconButton aria-label={`Edit ${skill.name}`} onClick={onEdit} className={styles.edit}>
        <EditIcon className={styles.editIcon} />
      </IconButton>
      <SegmentedControl
        label={`${question} ${skill.name}`}
        options={RESULT_OPTIONS}
        value={skill.result}
        onChange={onAnswer}
        className={styles.answer}
      />
    </li>
  );
}
