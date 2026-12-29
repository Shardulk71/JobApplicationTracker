"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { writeSummary } from "@/app/(app)/jobs/[jobId]/actions";
import { SparkleIcon } from "@/components/ui/icons/icons";
import { DetailSection } from "../DetailSection/DetailSection";
import { useJobRequest } from "../useJobRequest";
import { WriteSummary } from "../WriteSummary/WriteSummary";
import styles from "./CompanySummary.module.css";

type CompanySummaryProps = {
  jobId: string;
  company: string;
  /** Null when the AI has not looked yet, and empty when the post says nothing about the company. */
  summary: string | null;
  hasPost: boolean;
};

export function CompanySummary({ jobId, company, summary, hasPost }: CompanySummaryProps) {
  const { run, isPending, error } = useJobRequest(() => writeSummary(jobId, true));
  const isMissing = summary === null && hasPost;

  return (
    <DetailSection
      title={`About ${company}`}
      description={summary && "Written by AI from this job post"}
      aside={
        hasPost &&
        !isMissing && (
          <Button variant="text" size="small" startIcon={<SparkleIcon />} onClick={run} disabled={isPending}>
            {isPending ? "Generating…" : "Regenerate"}
          </Button>
        )
      }
    >
      {isMissing ? (
        <WriteSummary jobId={jobId} />
      ) : (
        <Typography className={styles.summary}>
          {summary || (hasPost ? "This job post does not say what the company does." : "No company summary yet.")}
        </Typography>
      )}
      {error && (
        <Typography role="alert" variant="body2" color="error">
          {error}
        </Typography>
      )}
    </DetailSection>
  );
}
