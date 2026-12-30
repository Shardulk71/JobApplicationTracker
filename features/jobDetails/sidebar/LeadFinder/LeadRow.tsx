"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { BookmarkIcon, CheckIcon, CloseIcon, HelpIcon } from "@/components/ui/icons/icons";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import type { Lead, LeadCheck } from "@/lib/types";
import { getInitials } from "@/lib/utils/text";
import type { Tone } from "@/theme/tone";
import styles from "./LeadRow.module.css";

const CHECK_RESULTS: Record<LeadCheck["result"], { Icon: typeof CheckIcon; tone: Tone; suffix: string }> = {
  yes: { Icon: CheckIcon, tone: "tertiary", suffix: "" },
  no: { Icon: CloseIcon, tone: "neutral", suffix: " does not match" },
  unconfirmed: { Icon: HelpIcon, tone: "neutral", suffix: " not confirmed" },
};

export function LeadRow({ lead }: { lead: Lead }) {
  const showNotice = useNotice();
  const [isSaved, setIsSaved] = useState(false);

  // TODO: save through a server action once the database is ready.
  function toggleSaved() {
    setIsSaved(!isSaved);
    showNotice(
      isSaved
        ? `${lead.name} removed from this job.`
        : `${lead.name} marked as saved. This is sample data, so it is not kept.`,
    );
  }

  return (
    <li className={styles.leadRow}>
      <ToneAvatar size="medium">{getInitials(lead.name)}</ToneAvatar>
      <div className={styles.content}>
        <Typography variant="subtitle1" component="h3">
          {lead.name} · {lead.role}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {lead.reason}
        </Typography>
        <ul aria-label="Match checks" className={styles.checks}>
          {lead.checks.map(({ label, result }) => {
            const { Icon, tone, suffix } = CHECK_RESULTS[result];
            return (
              <li key={label} data-tone={tone} className={styles.check}>
                <Icon className={styles.checkIcon} />
                {label}
                {suffix}
              </li>
            );
          })}
        </ul>
        <div className={styles.actions}>
          <Button
            variant="neutral"
            size="small"
            startIcon={isSaved ? <CheckIcon /> : <BookmarkIcon />}
            aria-label={`${isSaved ? "Lead Saved" : "Save Lead"}: ${lead.name}`}
            onClick={toggleSaved}
          >
            {isSaved ? "Lead Saved" : "Save Lead"}
          </Button>
          <ActionButton label="Draft Message" aria-label={`Draft Message: ${lead.name}`} variant="contained" />
        </div>
      </div>
    </li>
  );
}
