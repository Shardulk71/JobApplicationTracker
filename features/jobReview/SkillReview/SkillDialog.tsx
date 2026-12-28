"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import { useId, useState, type FormEvent } from "react";
import { SegmentedControl } from "@/components/ui/SegmentedControl/SegmentedControl";
import { TextInput } from "@/components/ui/TextInput/TextInput";
import { SKILL_RESULTS } from "@/features/jobs/skillResults";
import type { Skill, SkillResult } from "@/lib/match";
import { hasSkillNamed } from "@/lib/review";
import styles from "./SkillDialog.module.css";

const RESULT_OPTIONS = (["has", "partly", "missing"] as const satisfies SkillResult[]).map((value) => ({
  value,
  label: SKILL_RESULTS[value].shortLabel,
}));

const IMPORTANCE_OPTIONS: { value: "must" | "nice"; label: string }[] = [
  { value: "must", label: "Must have" },
  { value: "nice", label: "Nice to have" },
];

type SkillDialogProps = {
  /** The skill to correct, or null to add one. */
  skill: Skill | null;
  otherSkills: Skill[];
  onSave: (skill: Skill) => void;
  onRemove: () => void;
  onClose: () => void;
};

/** Render only while open, so each skill starts with its own values. */
export function SkillDialog({ skill, otherSkills, onSave, onRemove, onClose }: SkillDialogProps) {
  const titleId = useId();
  const [name, setName] = useState(skill?.name ?? "");
  const [result, setResult] = useState<SkillResult>(skill?.result ?? "missing");
  const [mustHave, setMustHave] = useState(skill?.mustHave ?? true);
  const [error, setError] = useState<string>();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) setError("Enter a skill name");
    else if (hasSkillNamed(otherSkills, trimmedName)) setError("This skill is already in the list");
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
          {skill ? "Correct Skill" : "Add Skill"}
        </Typography>
        <TextInput
          label="Skill"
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
          <span className={styles.choiceLabel}>Do you have it?</span>
          <SegmentedControl label="Do you have it?" options={RESULT_OPTIONS} value={result} onChange={setResult} />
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
              Remove Skill
            </Button>
          )}
          <Button variant="neutral" size="small" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" size="small">
            {skill ? "Update Skill" : "Add Skill"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
