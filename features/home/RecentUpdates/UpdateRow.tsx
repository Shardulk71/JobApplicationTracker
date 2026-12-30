import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { BookmarkIcon, MailIcon, WorkIcon } from "@/components/ui/icons/icons";
import { ListRow } from "@/components/ui/labels/ListRow/ListRow";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import { ReviewLabel } from "@/features/jobs/ReviewLabel/ReviewLabel";
import { CHAT_STATUSES, JOB_STATUSES } from "@/lib/job/status";
import { getJobPath, getReviewPath } from "@/lib/routes";
import type { JobStatus } from "@/lib/types";
import { getInitials } from "@/lib/utils/text";
import type { UpdateWithDetails } from "./RecentUpdates";

const JOB_ICONS: Record<JobStatus, typeof MailIcon> = {
  saved: BookmarkIcon,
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
          {job.needsReview && <ReviewLabel />}
        </>
      }
      description={summary}
      action={
        <ActionButton
          label={actionLabel}
          href={job.needsReview ? getReviewPath(job.id) : getJobPath(job.id)}
          variant={variant}
          showArrow
        />
      }
    />
  );
}
