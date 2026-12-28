"use client";

import Button from "@mui/material/Button";
import { useOptimistic, useState, useTransition } from "react";
import { deleteResumeInsights, removeResumeInsight } from "@/app/(app)/(main)/resume/actions";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog/ConfirmDialog";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import { getInsightKind, type ResumeInsight } from "@/lib/resumeReading";
import { pluralize } from "@/lib/text";
import { CredentialList } from "./CredentialList";
import { InsightChips } from "./InsightChips";
import { InsightGroup } from "./InsightGroup";
import styles from "./ResumeInsights.module.css";
import { WorkCarousel } from "./WorkCarousel";

/** Everything kept from the resume, so the user can see it and remove any of it. */
export function ResumeInsights({ insights: saved }: { insights: ResumeInsight[] }) {
  const showNotice = useNotice();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPending, startTransition] = useTransition();
  // An item disappears at once, and comes back if it could not be removed.
  const [insights, hideInsight] = useOptimistic(saved, (current, removed: ResumeInsight) =>
    current.filter((insight) => insight !== removed),
  );

  const ofKind = (...kinds: ResumeInsight["kind"][]) =>
    insights.filter((insight) => kinds.includes(getInsightKind(insight)));
  const jobs = ofKind("role");
  const work = ofKind("responsibility");
  const skills = ofKind("skill");
  const credentials = [...ofKind("degree"), ...ofKind("certification")];

  function removeInsight(insight: ResumeInsight) {
    startTransition(async () => {
      hideInsight(insight);
      const isRemoved = await removeResumeInsight(insight).catch(() => false);
      showNotice(isRemoved ? `Removed ${insight.name}.` : `Could not remove ${insight.name}. Please try again.`);
    });
  }

  function handleDelete() {
    setIsDeleting(false);
    startTransition(async () => {
      const isDeleted = await deleteResumeInsights().catch(() => false);
      showNotice(isDeleted ? "Insights deleted." : "Could not delete your insights. Please try again.");
    });
  }

  return (
    <SectionCard
      title="What We Keep"
      titleStyle="compact"
      subtitle={`${pluralize(insights.length, "insight")} from your resume`}
      aside={
        <Button
          variant="outlined"
          color="error"
          size="small"
          disabled={isPending}
          onClick={() => setIsDeleting(true)}
          className={styles.delete}
        >
          Delete Insights
        </Button>
      }
    >
      <InsightGroup label="Jobs" count={jobs.length}>
        {(heading) => (
          <>
            {heading}
            <InsightChips insights={jobs} onRemove={removeInsight} />
          </>
        )}
      </InsightGroup>
      <InsightGroup label="What You Did" count={work.length}>
        {(heading) => <WorkCarousel heading={heading} label="What You Did" insights={work} onRemove={removeInsight} />}
      </InsightGroup>
      <InsightGroup label="Skills" count={skills.length}>
        {(heading) => (
          <>
            {heading}
            <InsightChips insights={skills} onRemove={removeInsight} />
          </>
        )}
      </InsightGroup>
      <InsightGroup label="Education & Certifications" count={credentials.length}>
        {(heading) => (
          <>
            {heading}
            <CredentialList insights={credentials} onRemove={removeInsight} />
          </>
        )}
      </InsightGroup>
      <ConfirmDialog
        open={isDeleting}
        title="Delete Your Insights?"
        message="New jobs will not be compared with your resume. Jobs you already added keep their matches. You cannot undo it."
        confirmLabel="Delete Insights"
        cancelLabel="Keep Insights"
        isPending={isPending}
        onConfirm={handleDelete}
        onClose={() => setIsDeleting(false)}
      />
    </SectionCard>
  );
}
