import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { MatchRing } from "@/components/ui/MatchRing/MatchRing";
import { KIND_DETAILS } from "@/features/jobs/skillKinds";
import { SkillTag } from "@/features/jobs/SkillTag/SkillTag";
import { calculateMatch, getSkillsOfKind, SKILL_KINDS } from "@/lib/match";
import { getReviewPath } from "@/lib/routes";
import type { Job } from "@/lib/types";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./SkillMatch.module.css";

type SkillMatchProps = {
  job: Pick<Job, "id" | "skills" | "needsReview">;
  resumeProof: string | null;
};

/** The match score with everything behind it. */
export function SkillMatch({ job, resumeProof }: SkillMatchProps) {
  const { skills } = job;
  const match = calculateMatch(skills);
  const groups = SKILL_KINDS.map((kind) => ({ kind, items: getSkillsOfKind(skills, kind) }));

  return (
    <DetailSection
      title="Keywords & Resume Match"
      description={
        match === null
          ? skills.length === 0
            ? "No skills found in this job post yet"
            : "Review this job and answer every item to see your match"
          : "Match with this job post, based on your answers"
      }
      leading={match !== null && <MatchRing value={match} />}
      className={styles.skillMatch}
    >
      {groups.filter(({ items }) => items.length > 0).map(({ kind, items }) => (
        <div key={kind} className={styles.group}>
          <Typography variant="overline" component="h3" color="textSecondary">
            {KIND_DETAILS[kind].label}
          </Typography>
          <ul className={styles.skills}>
            {items.map((skill) => (
              <li key={skill.name} className={styles.skill}>
                <SkillTag skill={skill} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Typography variant="body2" color="textSecondary">
        <strong className={styles.proofLabel}>Resume proof:</strong> {resumeProof ? `“${resumeProof}”` : "not confirmed"}
        {!resumeProof && job.needsReview && (
          <>
            {" · "}
            <Link component={NextLink} href={getReviewPath(job.id)}>
              review checklist
            </Link>
          </>
        )}
      </Typography>
    </DetailSection>
  );
}
