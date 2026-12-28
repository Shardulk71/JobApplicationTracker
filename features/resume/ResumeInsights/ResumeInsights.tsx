"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState, useTransition } from "react";
import { deleteResumeInsights } from "@/app/(app)/(main)/resume/actions";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog/ConfirmDialog";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import type { ResumeInsight } from "@/lib/resumeReading";
import { pluralize } from "@/lib/text";
import styles from "./ResumeInsights.module.css";

const GROUPS: { kind: ResumeInsight["kind"]; label: string }[] = [
  { kind: "role", label: "Jobs" },
  { kind: "responsibility", label: "What You Did" },
  { kind: "skill", label: "Skills and Education" },
];

/** Everything kept from the resume, so the user can see it and delete it. */
export function ResumeInsights({ insights }: { insights: ResumeInsight[] }) {
  const showNotice = useNotice();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPending, startTransition] = useTransition();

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
      subtitle={`${pluralize(insights.length, "insight")}, each with the words that show it`}
      aside={
        <Button variant="neutral" size="small" disabled={isPending} onClick={() => setIsDeleting(true)}>
          Delete Insights
        </Button>
      }
    >
      {GROUPS.map(({ kind, label }) => {
        const group = insights.filter((insight) => insight.kind === kind);
        return (
          group.length > 0 && (
            <div key={kind} className={styles.group}>
              <Typography variant="overline" component="h3" color="textSecondary">
                {label}
              </Typography>
              <ul className={styles.insights}>
                {group.map(({ name, proof }) => (
                  <li key={`${name} ${proof}`} className={styles.insight}>
                    <Typography variant="subtitle1" component="p">
                      {name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      “{proof}”
                    </Typography>
                  </li>
                ))}
              </ul>
            </div>
          )
        );
      })}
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
