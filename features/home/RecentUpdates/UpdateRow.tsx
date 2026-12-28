import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import { AddImageIcon, FlagIcon, MailIcon, WorkIcon } from "@/components/ui/icons/icons";
import { ListRow } from "@/components/ui/ListRow/ListRow";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import { ToneAvatar } from "@/components/ui/ToneAvatar/ToneAvatar";
import { CHAT_STATUSES, JOB_STATUSES } from "@/lib/status";
import { getInitials } from "@/lib/text";
import type { JobStatus } from "@/lib/types";
import type { UpdateWithDetails } from "./RecentUpdates";
import styles from "./UpdateRow.module.css";

const JOB_ICONS: Record<JobStatus, typeof MailIcon> = {
  saved: AddImageIcon,
  applied: MailIcon,
  screening: MailIcon,
  interviewing: WorkIcon,
  offer: WorkIcon,
  rejected: MailIcon,
};

type UpdateRowProps = {
  update: UpdateWithDetails;
  /** Draws attention to the newest update. */
  isHighlighted: boolean;
};

export function UpdateRow({ update, isHighlighted }: UpdateRowProps) {
  const { job, contact, summary, actionLabel } = update;
  const variant = isHighlighted ? "tonal" : "neutral";

  if (contact) {
    const status = CHAT_STATUSES[contact.status];
    return (
      <ListRow
        leading={<ToneAvatar tone={status.tone}>{getInitials(contact.name)}</ToneAvatar>}
        title={contact.name}
        meta={
          <StatusLabel tone={status.tone} size="small">
            {status.label}
          </StatusLabel>
        }
        description={`${job.company} · ${summary}`}
        action={<ActionButton label={actionLabel} variant={variant} />}
      />
    );
  }

  const status = JOB_STATUSES[job.status];
  const JobIcon = JOB_ICONS[job.status];
  return (
    <ListRow
      leading={
        <ToneAvatar tone={status.tone} shape="square">
          <JobIcon />
        </ToneAvatar>
      }
      title={`${job.company} · ${job.title}`}
      meta={
        <>
          <StatusLabel tone={status.tone} size="small">
            {status.label}
          </StatusLabel>
          {job.needsReview && (
            <StatusLabel
              tone="neutral"
              size="small"
              icon={<FlagIcon className={styles.reviewIcon} />}
              className={styles.reviewLabel}
            >
              Needs review
            </StatusLabel>
          )}
        </>
      }
      description={summary}
      action={<ActionButton label={actionLabel} variant={variant} endIcon={<span className={styles.arrow}>→</span>} />}
    />
  );
}
