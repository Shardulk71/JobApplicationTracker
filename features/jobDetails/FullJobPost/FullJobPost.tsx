import Typography from "@mui/material/Typography";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./FullJobPost.module.css";

/** The saved copy of the job post, because posts get taken down. */
export function FullJobPost({ text }: { text: string | null }) {
  return (
    <DetailSection title="Full Job Post">
      <Typography className={styles.text}>{text ?? "No job post was saved for this job."}</Typography>
    </DetailSection>
  );
}
