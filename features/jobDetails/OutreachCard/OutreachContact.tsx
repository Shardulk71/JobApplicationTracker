import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import glass from "@/components/ui/cards/glassSheen.module.css";
import { ContactStatus } from "@/features/chats/ContactStatus/ContactStatus";
import { NextStepButton } from "@/features/chats/NextStepButton/NextStepButton";
import { NotesButton } from "@/features/chats/NotesButton/NotesButton";
import { getGmailSearchUrl, getRoleText, getSentText } from "@/lib/contacts/coffeeChat";
import type { Contact } from "@/lib/types";
import styles from "./OutreachContact.module.css";

type OutreachContactProps = {
  company: string;
  contact: Contact;
};

/** Someone the user messaged about this job. */
export function OutreachContact({ company, contact }: OutreachContactProps) {
  const { name, profileUrl, channel, lastActivity } = contact;
  // Sample people are not in the database, so they have no notes or real emails.
  const isSample = channel !== null;

  return (
    <li className={clsx(glass.glassSheen, styles.outreachContact)}>
      <div className={styles.header}>
        <div className={styles.person}>
          <Typography variant="subtitle1" component="h3">
            {profileUrl ? (
              <Link
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                color="inherit"
                underline="hover"
                aria-label={`${name}, open profile (opens in a new tab)`}
              >
                {name} ↗
              </Link>
            ) : (
              name
            )}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {getRoleText(contact, company)}
          </Typography>
          {!isSample && (
            <Typography variant="caption" color="textSecondary">
              {getSentText(lastActivity)}
            </Typography>
          )}
        </div>
        <ContactStatus contact={contact} />
      </div>
      {isSample ? (
        <NextStepButton contact={contact} className={styles.nextStep} />
      ) : (
        <div className={styles.footer}>
          <NotesButton contact={contact} className={styles.notes} />
          <ExternalLink href={getGmailSearchUrl(name)} label="Check Email" description={`Check Email: search Gmail for ${name}`} />
        </div>
      )}
    </li>
  );
}
