import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { CHAT_STATUSES } from "@/lib/job/status";
import type { Contact } from "@/lib/types";
import styles from "./ContactMessage.module.css";

type ContactMessageProps = {
  contact: Contact;
  className?: string;
};

/** The latest message with a contact, in one line. */
export function ContactMessage({ contact, className }: ContactMessageProps) {
  const { status, channel, latestMessage } = contact;
  const { tone, emphasis } = CHAT_STATUSES[status];

  return (
    <Typography
      variant="body2"
      // Color marks a clear answer by email. Anything still open stays gray.
      data-tone={channel === "email" && emphasis !== "normal" ? tone : "neutral"}
      className={clsx(styles.contactMessage, className)}
    >
      {channel === "email" ? `Email: ${latestMessage}` : latestMessage}
    </Typography>
  );
}
