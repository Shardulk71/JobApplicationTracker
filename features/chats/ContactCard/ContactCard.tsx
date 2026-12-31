import Typography from "@mui/material/Typography";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { RecordCard } from "@/components/ui/cards/RecordCard/RecordCard";
import { LinkIcon } from "@/components/ui/icons/icons";
import { ContactAvatar } from "@/components/ui/labels/ContactAvatar/ContactAvatar";
import { ContactMessage } from "@/features/chats/ContactMessage/ContactMessage";
import { ContactStatus } from "@/features/chats/ContactStatus/ContactStatus";
import { NextStepButton } from "@/features/chats/NextStepButton/NextStepButton";
import { NotesButton } from "@/features/chats/NotesButton/NotesButton";
import { getRoleAtCompany } from "@/lib/contacts/coffeeChat";
import { CHAT_STATUSES } from "@/lib/job/status";
import { getContactPath } from "@/lib/routes";
import type { Contact, Job } from "@/lib/types";
import styles from "./ContactCard.module.css";

export type ContactWithJob = Contact & { job: Job };

type ContactCardProps = {
  contact: ContactWithJob;
  className?: string;
};

export function ContactCard({ contact, className }: ContactCardProps) {
  const { id, name, job, status, channel, lastActivity } = contact;
  const { tone, emphasis } = CHAT_STATUSES[status];

  return (
    <RecordCard
      tone={tone}
      emphasis={emphasis}
      status={<ContactStatus contact={contact} showIcon />}
      statusPlacement="belowTitle"
      timestamp={lastActivity}
      avatar={<ContactAvatar name={name} />}
      title={name}
      subtitle={getRoleAtCompany(contact)}
      footer={
        <>
          {/* Sample people are not in the database, so they have no notes. */}
          {channel === null ? <NotesButton contact={contact} className={styles.notes} /> : <NextStepButton contact={contact} />}
          <ActionButton
            label="Open Details"
            href={getContactPath(id)}
            aria-label={`Open Details: ${name}`}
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
      {contact.latestMessage && <ContactMessage contact={contact} />}
    </RecordCard>
  );
}
