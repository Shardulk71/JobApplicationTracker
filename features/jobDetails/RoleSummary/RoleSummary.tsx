import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import type { JobDetails } from "@/lib/types";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./RoleSummary.module.css";

type RoleSummaryProps = Pick<JobDetails, "summary" | "responsibilities"> & {
  /** Leave out when no post was saved. */
  onReadPost?: () => void;
};

export function RoleSummary({ summary, responsibilities, onReadPost }: RoleSummaryProps) {
  return (
    <DetailSection
      title="Role Summary"
      aside={
        onReadPost && (
          <Button variant="text" size="small" onClick={onReadPost}>
            Read full post →
          </Button>
        )
      }
    >
      <Typography className={styles.summary}>{summary ?? "No summary yet."}</Typography>
      {responsibilities.length > 0 && (
        <ul className={styles.responsibilities}>
          {responsibilities.map((responsibility) => (
            <li key={responsibility}>{responsibility}</li>
          ))}
        </ul>
      )}
    </DetailSection>
  );
}
