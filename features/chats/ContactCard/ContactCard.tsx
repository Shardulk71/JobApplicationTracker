import Typography from "@mui/material/Typography";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { RecordCard } from "@/components/ui/cards/RecordCard/RecordCard";
import { LinkIcon } from "@/components/ui/icons/icons";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import { ContactMessage } from "@/features/chats/ContactMessage/ContactMessage";
import { ContactSteps } from "@/features/chats/ContactSteps/ContactSteps";
import { getRoleText } from "@/lib/contacts/coffeeChat";
import { CHAT_STATUSES } from "@/lib/job/status";
import { getJobPath } from "@/lib/routes";
import type { Contact, Job } from "@/lib/types";
import { getInitials } from "@/lib/utils/text";
import styles from "./ContactCard.module.css";

export type ContactWithJob = Contact & { job: Job };

type ContactCardProps = {
  contact: ContactWithJob;
  className?: string;
};

export function ContactCard({ contact, className }: ContactCardProps) {
  const { name, company, leftCompany, job, status, lastActivity } = contact;
  const { label, tone, emphasis } = CHAT_STATUSES[status];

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
      subtitle={leftCompany ? getRoleText(contact, company) : `${getRoleText(contact, company)} @ ${company}`}
      footer={
        <>
          <ContactSteps contact={contact} />
          <ActionButton
            label="Open Job"
            href={getJobPath(job.id)}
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
      <ContactMessage contact={contact} />
    </RecordCard>
  );
}
