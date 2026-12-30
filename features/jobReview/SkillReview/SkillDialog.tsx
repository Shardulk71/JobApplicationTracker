"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import { useId, useState, type FormEvent } from "react";
import { SegmentedControl } from "@/components/ui/inputs/SegmentedControl/SegmentedControl";
import { TextInput } from "@/components/ui/inputs/TextInput/TextInput";
import { KIND_DETAILS } from "@/features/jobs/skillKinds";
import { RESULT_OPTIONS } from "@/features/jobs/skillResults";
import type { Skill, SkillKind, SkillResult } from "@/lib/job/match";
import { hasSkillNamed } from "@/lib/job/review";
import styles from "./SkillDialog.module.css";

const IMPORTANCE_OPTIONS: { value: "must" | "nice"; label: string }[] = [
  { value: "must", label: "Required" },
  { value: "nice", label: "Nice to have" },
];

type SkillDialogProps = {
  /** The skill to correct, or null to add one. */
  skill: Skill | null;
  kind: SkillKind;
  otherSkills: Skill[];
  onSave: (skill: Skill) => void;
  onRemove: () => void;
  onClose: () => void;
};

/** Render only while open, so each skill starts with its own values. */
export function SkillDialog({ skill, kind, otherSkills, onSave, onRemove, onClose }: SkillDialogProps) {
  const titleId = useId();
  const { noun } = KIND_DETAILS[kind];
  const [name, setName] = useState(skill?.name ?? "");
  const [result, setResult] = useState<SkillResult | null>(skill ? skill.result : "missing");
  const [mustHave, setMustHave] = useState(skill?.mustHave ?? true);
  const [error, setError] = useState<string>();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) setError(`Enter the ${noun.toLowerCase()}`);
    else if (hasSkillNamed(otherSkills, trimmedName)) setError("This is already in the list");
    else onSave({ name: trimmedName, mustHave, result });
  }

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby={titleId}
      slotProps={{ paper: { className: styles.paper } }}
    >
      <form noValidate onSubmit={handleSubmit} className={styles.skillDialog}>
        <Typography id={titleId} variant="h3" component="h2">
          {skill ? `Edit ${noun}` : `Add ${noun}`}
        </Typography>
        <TextInput
          label={noun}
          name="skill"
          value={name}
          onChange={(value) => {
            setName(value);
            setError(undefined);
          }}
          required
          autoFocus
          error={error}
        />
        <div className={styles.choice}>
          <span className={styles.choiceLabel}>Do you have this?</span>
          <SegmentedControl label="Do you have this?" options={RESULT_OPTIONS} value={result} onChange={setResult} />
        </div>
        <div className={styles.choice}>
          <span className={styles.choiceLabel}>How important is it to this job?</span>
          <SegmentedControl
            label="How important is it to this job?"
            options={IMPORTANCE_OPTIONS}
            value={mustHave ? "must" : "nice"}
            onChange={(value) => setMustHave(value === "must")}
          />
        </div>
        <div className={styles.actions}>
          {skill && (
            <Button variant="text" size="small" color="error" onClick={onRemove} className={styles.remove}>
              Remove {noun}
            </Button>
          )}
          <Button variant="neutral" size="small" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" size="small">
            {skill ? "Save Changes" : `Add ${noun}`}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
