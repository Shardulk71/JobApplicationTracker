import Typography from "@mui/material/Typography";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { ContactMessage } from "@/features/chats/ContactMessage/ContactMessage";
import { NextStepButton } from "@/features/chats/NextStepButton/NextStepButton";
import { CHAT_STATUSES } from "@/lib/job/status";
import type { Contact } from "@/lib/types";
import styles from "./OutreachCard.module.css";

type OutreachCardProps = {
  company: string;
  /** Only the people contacted about this job. */
  contacts: Contact[];
};

export function OutreachCard({ company, contacts }: OutreachCardProps) {
  return (
    <SectionCard
      title={`Reached Out · ${company} Only (${contacts.length})`}
      titleStyle="compact"
      className={styles.outreachCard}
    >
      {contacts.length === 0 ? (
        <Typography variant="body2" color="textSecondary">
          You have not contacted anyone about this job yet.
        </Typography>
      ) : (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <li key={contact.id} className={styles.contact}>
              <div className={styles.contactHeader}>
                <Typography variant="subtitle1" component="h3">
                  {contact.name} · {contact.role}
                </Typography>
                <StatusLabel tone={CHAT_STATUSES[contact.status].tone} size="small">
                  {CHAT_STATUSES[contact.status].label}
                </StatusLabel>
              </div>
              <ContactMessage contact={contact} />
              <NextStepButton contact={contact} className={styles.nextStep} />
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
