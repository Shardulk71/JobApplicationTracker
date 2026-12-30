import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import type { JobDetails } from "@/lib/types";
import { DetailSection } from "../../shared/DetailSection/DetailSection";
import { WriteSummary } from "../../shared/WriteSummary/WriteSummary";
import styles from "./RoleSummary.module.css";

type RoleSummaryProps = Pick<JobDetails, "summary" | "responsibilities"> & {
  jobId: string;
  /** Leave out when no post was saved. */
  onReadPost?: () => void;
};

export function RoleSummary({ jobId, summary, responsibilities, onReadPost }: RoleSummaryProps) {
  return (
    <DetailSection
      title="Role Summary"
      description={summary && "Written by AI from this job post"}
      aside={
        onReadPost && (
          <Button variant="text" size="small" onClick={onReadPost}>
            Read full post →
          </Button>
        )
      }
    >
      {summary || !onReadPost ? (
        <Typography className={styles.summary}>{summary ?? "No summary yet."}</Typography>
      ) : (
        <WriteSummary jobId={jobId} />
      )}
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
