"use client";

import Link from "next/link";
import { useState } from "react";
import { MatchRing } from "@/components/ui/charts/MatchRing/MatchRing";
import { DetailSection } from "@/features/jobDetails/shared/DetailSection/DetailSection";
import {
  calculateMatchSoFar,
  countUnanswered,
  getSkillsOfKind,
  SKILL_KINDS,
  type Skill,
  type SkillKind,
} from "@/lib/job/match";
import { markRestYes, type ReviewSkill } from "@/lib/job/review";
import { pluralize } from "@/lib/utils/text";
import { SkillDialog } from "./SkillDialog";
import { SkillGroup } from "./SkillGroup";
import styles from "./SkillReview.module.css";

type SkillReviewProps = {
  skills: ReviewSkill[];
  /** True when the user has resume insights saved now, even if this job was added before that. */
  hasResume: boolean;
  showsAll: boolean;
  onShowAll: () => void;
  onChange: (skills: ReviewSkill[]) => void;
};

/** What the job asks for, with answers filled in from the resume. Changing an answer updates the score. */
export function SkillReview({ skills, hasResume, showsAll, onShowAll, onChange }: SkillReviewProps) {
  const [editing, setEditing] = useState<{ kind: SkillKind; skill: ReviewSkill | null } | null>(null);
  const [isPrefilled] = useState(() => skills.some((skill) => skill.result !== null));
  const match = calculateMatchSoFar(skills);
  const blankCount = countUnanswered(skills);

  function replaceSkill(skill: ReviewSkill, changes: Partial<Skill>) {
    onChange(skills.map((current) => (current === skill ? { ...skill, ...changes } : current)));
  }

  function saveSkill(changes: Skill) {
    if (editing?.skill) replaceSkill(editing.skill, changes);
    else onChange([...skills, { ...changes, kind: editing?.kind, original: null }]);
    setEditing(null);
  }

  return (
    <DetailSection
      title="How You Match This Job"
      description={
        <>
          AI listed these from the job post
          {isPrefilled ? " and pre-filled answers from your resume where found. " : ". "}
          {blankCount > 0 && (
            <strong className={styles.toAnswer}>
              {isPrefilled
                ? `${pluralize(blankCount, "item")} not in your resume. Pick an answer for each.`
                : `${pluralize(blankCount, "item")} to answer.`}
            </strong>
          )}
          {!isPrefilled && !hasResume && (
            <>
              {" "}
              <Link href="/resume" className={styles.resumeLink}>
                Add your resume
              </Link>{" "}
              to have the next job pre-filled.
            </>
          )}
          {!isPrefilled &&
            hasResume &&
            " Nothing was pre-filled. If you added your resume after this job, discard the job and add it again."}
        </>
      }
      leading={match !== null && <MatchRing value={match} size="large" />}
    >
      {SKILL_KINDS.map((kind) => {
        const group = getSkillsOfKind(skills, kind);
        // Skills always show, so the user can add one to an empty list.
        if (group.length === 0 && kind !== "skill") return null;
        return (
          <SkillGroup
            key={kind}
            kind={kind}
            skills={group}
            showsMissing={isPrefilled}
            showsAll={showsAll}
            onShowAll={onShowAll}
            onMarkRestYes={() => onChange(markRestYes(skills))}
            onAdd={() => setEditing({ kind, skill: null })}
            onEdit={(skill) => setEditing({ kind, skill })}
            onAnswer={(skill, result) => replaceSkill(skill, { result })}
          />
        );
      })}
      {editing && (
        <SkillDialog
          skill={editing.skill}
          kind={editing.kind}
          otherSkills={skills.filter((skill) => skill !== editing.skill)}
          onSave={saveSkill}
          onRemove={() => {
            onChange(skills.filter((skill) => skill !== editing.skill));
            setEditing(null);
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </DetailSection>
  );
}
