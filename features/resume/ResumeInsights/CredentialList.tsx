import Typography from "@mui/material/Typography";
import { RemoveButton } from "@/components/ui/actions/RemoveButton/RemoveButton";
import { SchoolIcon, VerifiedIcon } from "@/components/ui/icons/icons";
import { getInsightKind, type ResumeInsight } from "@/lib/resume/resumeReading";
import styles from "./CredentialList.module.css";

type CredentialListProps = {
  insights: ResumeInsight[];
  onRemove: (insight: ResumeInsight) => void;
};

/** Degrees and certifications, one on each line. */
export function CredentialList({ insights, onRemove }: CredentialListProps) {
  return (
    <ul className={styles.credentialList}>
      {insights.map((insight) => {
        const isDegree = getInsightKind(insight) === "degree";
        const Icon = isDegree ? SchoolIcon : VerifiedIcon;
        return (
          <li
            key={`${insight.name} ${insight.proof}`}
            data-tone={isDegree ? "primary" : "tertiary"}
            className={styles.credential}
          >
            <Icon className={styles.icon} />
            <Typography className={styles.name}>
              {insight.name}
              <span className={styles.type}>· {isDegree ? "Degree" : "Certification"}</span>
            </Typography>
            <RemoveButton name={insight.name} onClick={() => onRemove(insight)} />
          </li>
        );
      })}
    </ul>
  );
}
