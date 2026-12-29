"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { writeSummary } from "@/app/(app)/jobs/[jobId]/actions";
import { SparkleIcon } from "@/components/ui/icons/icons";
import { useJobRequest } from "../useJobRequest";
import styles from "./WriteSummary.module.css";

/** Asks the AI for the role and company summaries. For jobs saved without them. */
export function WriteSummary({ jobId }: { jobId: string }) {
  const { run, isPending, error } = useJobRequest(() => writeSummary(jobId));

  return (
    <div className={styles.writeSummary}>
      <Typography variant="body2" color="textSecondary">
        No summary yet. Google Gemini, an outside AI service, can read this post and generate one.
      </Typography>
      <Button variant="outlined" size="small" startIcon={<SparkleIcon />} onClick={run} disabled={isPending}>
        {isPending ? "Generating…" : "Generate Summary"}
      </Button>
      {error && (
        <Typography role="alert" variant="body2" color="error">
          {error}
        </Typography>
      )}
    </div>
  );
}
