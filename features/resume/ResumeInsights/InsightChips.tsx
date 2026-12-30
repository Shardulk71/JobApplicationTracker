import Chip from "@mui/material/Chip";
import { RemoveButton } from "@/components/ui/actions/RemoveButton/RemoveButton";
import type { ResumeInsight } from "@/lib/resume/resumeReading";
import { joinParts } from "@/lib/utils/text";
import styles from "./InsightChips.module.css";

type InsightChipsProps = {
  insights: ResumeInsight[];
  onRemove: (insight: ResumeInsight) => void;
};

/** Insights whose name says enough, such as skills. */
export function InsightChips({ insights, onRemove }: InsightChipsProps) {
  return (
    <ul className={styles.insightChips}>
      {insights.map((insight) => (
        <Chip
          key={`${insight.name} ${insight.proof} ${insight.organization}`}
          component="li"
          label={
            <span className={styles.name}>
              {joinParts([insight.name, insight.organization])}
              <RemoveButton name={insight.name} onClick={() => onRemove(insight)} />
            </span>
          }
          className={styles.chip}
        />
      ))}
    </ul>
  );
}
