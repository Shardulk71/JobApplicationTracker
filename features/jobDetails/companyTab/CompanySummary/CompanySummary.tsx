"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { writeSummary } from "@/app/(app)/jobs/[jobId]/prepActions";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { SparkleIcon } from "@/components/ui/icons/icons";
import { DetailSection } from "../../shared/DetailSection/DetailSection";
import { useJobRequest } from "../../shared/useJobRequest";
import { WriteSummary } from "../../shared/WriteSummary/WriteSummary";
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
          <Button variant="text" size="small" startIcon={<SparkleIcon />} onClick={run} loading={isPending} loadingPosition="start">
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
      <ErrorText>{error}</ErrorText>
    </DetailSection>
  );
}
