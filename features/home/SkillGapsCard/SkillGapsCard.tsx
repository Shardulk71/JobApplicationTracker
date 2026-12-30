import Typography from "@mui/material/Typography";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { ProgressBar } from "@/components/ui/charts/ProgressBar/ProgressBar";
import type { SkillGap } from "@/lib/summary";
import { toPercent } from "@/lib/utils/percent";
import { pluralize } from "@/lib/utils/text";
import type { Tone } from "@/theme/tone";
import styles from "./SkillGapsCard.module.css";

/** The most common gap stands out most. */
const TONES_BY_RANK: Tone[] = ["secondary", "primary", "neutral"];

type SkillGapsCardProps = {
  /** Sorted with the most common gap first. */
  gaps: SkillGap[];
  jobCount: number;
};

export function SkillGapsCard({ gaps, jobCount }: SkillGapsCardProps) {
  const highestCount = gaps[0]?.jobCount ?? 0;

  return (
    <SectionCard
      title="Top skill gaps"
      titleStyle="label"
      aside={
        <Typography variant="body2" color="textSecondary">
          {pluralize(jobCount, "job")}
        </Typography>
      }
      className={styles.skillGapsCard}
    >
      {gaps.length === 0 ? (
        <Typography variant="body2" color="textSecondary">
          No gaps found in your saved jobs.
        </Typography>
      ) : (
        <ul className={styles.list}>
          {gaps.map((gap, index) => (
            <li key={gap.skill} className={styles.gap}>
              <div className={styles.gapHeader}>
                <Typography variant="body2" component="span" className={styles.skill}>
                  {gap.skill}
                </Typography>
                <Typography variant="overline" className={styles.count}>
                  {pluralize(gap.jobCount, "job")}
                </Typography>
              </div>
              <ProgressBar value={toPercent(gap.jobCount, highestCount)} tone={TONES_BY_RANK[index] ?? "neutral"} />
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
