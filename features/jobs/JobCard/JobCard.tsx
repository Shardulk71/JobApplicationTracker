import Typography from "@mui/material/Typography";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import {
  AddIcon,
  BookmarkIcon,
  CalendarIcon,
  CancelIcon,
  CelebrationIcon,
  ClockIcon,
  HandshakeIcon,
  MailIcon,
  MailReadIcon,
} from "@/components/ui/icons/icons";
import { RecordCard } from "@/components/ui/cards/RecordCard/RecordCard";
import { MatchRing } from "@/components/ui/charts/MatchRing/MatchRing";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import { ReviewLabel } from "@/features/jobs/ReviewLabel/ReviewLabel";
import { calculateMatch } from "@/lib/job/match";
import { JOB_STATUSES } from "@/lib/job/status";
import { getJobPath, getReviewPath } from "@/lib/routes";
import type { Job, JobNewsType } from "@/lib/types";
import { joinParts } from "@/lib/utils/text";
import styles from "./JobCard.module.css";

const NEWS_ICONS: Record<JobNewsType, typeof MailIcon> = {
  email: MailIcon,
  chatReply: MailReadIcon,
  referral: HandshakeIcon,
  interview: CalendarIcon,
  offer: CelebrationIcon,
  rejection: CancelIcon,
  added: AddIcon,
  waiting: ClockIcon,
  notApplied: BookmarkIcon,
};

/** A job with the number of people contacted about it. */
export type JobWithOutreach = Job & { reachedOut: number; replied: number };

type JobCardProps = {
  job: JobWithOutreach;
  className?: string;
};

export function JobCard({ job, className }: JobCardProps) {
  const { label, tone, emphasis } = JOB_STATUSES[job.status];
  const match = calculateMatch(job.skills);
  const NewsIcon = NEWS_ICONS[job.latestNews.type];
  // Saved and applied jobs stay quiet; their status color is only for the dot and the match ring.
  const accentTone = emphasis === "normal" ? "neutral" : tone;
  const actionLabel = job.needsReview ? "Review" : "Open";

  return (
    <RecordCard
      tone={tone}
      emphasis={emphasis}
      status={
        <>
          <StatusLabel tone={tone} size="small">
            {label}
          </StatusLabel>
          {job.needsReview && <ReviewLabel />}
        </>
      }
      timestamp={job.lastActivity}
      avatar={
        <ToneAvatar tone={accentTone} shape="square" size="medium">
          {job.company[0]}
        </ToneAvatar>
      }
      title={job.title}
      subtitle={joinParts([job.company, job.location, job.salary])}
      footer={
        <>
          {match !== null && <MatchRing value={match} size="small" tone={tone} />}
          <div className={styles.match}>
            <Typography variant="body2" component="p" className={styles.matchLabel}>
              {match === null ? "JD Match not confirmed" : "JD Match"}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {job.reachedOut === 0 ? "0 reached out yet" : `${job.reachedOut} reached out · ${job.replied} replied`}
            </Typography>
          </div>
          <ActionButton
            label={actionLabel}
            href={job.needsReview ? getReviewPath(job.id) : getJobPath(job.id)}
            aria-label={`${actionLabel} ${job.title} at ${job.company}`}
            variant="text"
            showArrow
          />
        </>
      }
      className={className}
    >
      <Typography variant="body2" data-tone={accentTone} className={styles.news}>
        <NewsIcon className={styles.newsIcon} />
        {job.latestNews.summary}
      </Typography>
    </RecordCard>
  );
}
