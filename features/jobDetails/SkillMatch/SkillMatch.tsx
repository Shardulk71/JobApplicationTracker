import Typography from "@mui/material/Typography";
import { MatchRing } from "@/components/ui/MatchRing/MatchRing";
import { KIND_DETAILS } from "@/features/jobs/skillKinds";
import { SkillTag } from "@/features/jobs/SkillTag/SkillTag";
import { calculateMatch, getSkillsOfKind, SKILL_KINDS, type Skill } from "@/lib/match";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./SkillMatch.module.css";

type SkillMatchProps = {
  skills: Skill[];
  resumeProof: string | null;
};

/** The match score with everything behind it. */
export function SkillMatch({ skills, resumeProof }: SkillMatchProps) {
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
      </Typography>
    </DetailSection>
  );
}
