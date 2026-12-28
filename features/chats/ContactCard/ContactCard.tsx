import Typography from "@mui/material/Typography";
import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import { LinkIcon } from "@/components/ui/icons/icons";
import { RecordCard } from "@/components/ui/RecordCard/RecordCard";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import { ToneAvatar } from "@/components/ui/ToneAvatar/ToneAvatar";
import { CHAT_STATUSES } from "@/lib/status";
import { getInitials } from "@/lib/text";
import type { Contact, Job } from "@/lib/types";
import styles from "./ContactCard.module.css";

export type ContactWithJob = Contact & { job: Job };

/** The most useful next step. The app cannot see LinkedIn replies, so the user marks them. */
function getNextStep({ status, channel }: Contact) {
  if (status === "agreed") return "Prep Notes";
  if (status === "declined") return "Archive";
  return channel === "linkedin" ? "Mark as Replied" : "Reply";
}

type ContactCardProps = {
  contact: ContactWithJob;
  className?: string;
};

export function ContactCard({ contact, className }: ContactCardProps) {
  const { name, role, company, job, status, channel, latestMessage, lastActivity } = contact;
  const { label, tone, emphasis } = CHAT_STATUSES[status];
  const nextStep = getNextStep(contact);
  const isWaitingForChat = status === "agreed";

  return (
    <RecordCard
      tone={tone}
      emphasis={emphasis}
      status={
        <StatusLabel tone={tone} size="small">
          {label}
        </StatusLabel>
      }
      timestamp={lastActivity}
      avatar={
        <ToneAvatar tone={emphasis === "strong" ? tone : "neutral"} size="medium">
          {getInitials(name)}
        </ToneAvatar>
      }
      title={name}
      subtitle={`${role} @ ${company}`}
      footer={
        <>
          <ActionButton
            label={nextStep}
            aria-label={`${nextStep}: ${name}`}
            variant={isWaitingForChat ? "contained" : "neutral"}
          />
          <ActionButton
            label="Open Job"
            aria-label={`Open Job: ${job.title} at ${job.company}`}
            variant="text"
            showArrow
          />
        </>
      }
      className={className}
    >
      <Typography variant="body2" color="textSecondary" className={styles.job}>
        <LinkIcon className={styles.jobIcon} />
        <span>
          For:{" "}
          <strong className={styles.jobTitle}>
            {job.title} · {job.company}
          </strong>
        </span>
      </Typography>
      <Typography
        variant="body2"
        // Color marks a clear answer by email. Anything still open stays gray.
        data-tone={channel === "email" && emphasis !== "normal" ? tone : "neutral"}
        className={styles.message}
      >
        {channel === "email" ? `Email: ${latestMessage}` : latestMessage}
      </Typography>
    </RecordCard>
  );
}
