import Typography from "@mui/material/Typography";
import { MatchRing } from "@/components/ui/MatchRing/MatchRing";
import { SkillTag } from "@/features/jobs/SkillTag/SkillTag";
import { calculateMatch, getMatchPoints, type Skill } from "@/lib/match";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./SkillMatch.module.css";

type SkillMatchProps = {
  skills: Skill[];
  resumeProof: string | null;
};

/** The match score with the skills and points behind it. */
export function SkillMatch({ skills, resumeProof }: SkillMatchProps) {
  const match = calculateMatch(skills);
  const { earned, possible } = getMatchPoints(skills);

  return (
    <DetailSection
      title="Keywords & Resume Match"
      description={
        match === null
          ? "No skills found in this job post yet"
          : `Match with this job post: ${earned} of ${possible} points. Must-have skills count 2×, partly counts half`
      }
      leading={match !== null && <MatchRing value={match} />}
      className={styles.skillMatch}
    >
      {skills.length > 0 && (
        <ul className={styles.skills}>
          {skills.map((skill) => (
            <li key={skill.name}>
              <SkillTag skill={skill} />
            </li>
          ))}
        </ul>
      )}
      <Typography variant="body2" color="textSecondary">
        <strong className={styles.proofLabel}>Resume proof:</strong> {resumeProof ? `“${resumeProof}”` : "not confirmed"}
      </Typography>
    </DetailSection>
  );
}
