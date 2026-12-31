"use client";

import Button from "@mui/material/Button";
import clsx from "clsx";
import { NextStepButton } from "@/features/chats/NextStepButton/NextStepButton";
import { useContactStatus } from "@/features/chats/useContactStatus";
import type { Contact } from "@/lib/types";
import styles from "./ContactSteps.module.css";

type ContactStepsProps = {
  contact: Contact;
  className?: string;
};

/** Moves a coffee chat forward, or back when the user pressed something by mistake. */
export function ContactSteps({ contact, className }: ContactStepsProps) {
  const { id, name, status, channel } = contact;
  const { setStatus, isPending } = useContactStatus(id);
  const isWaiting = status === "reachedOut";

  // Sample people are not in the database.
  if (channel) return <NextStepButton contact={contact} className={className} />;

  return (
    <div className={clsx(styles.contactSteps, className)}>
      {isWaiting && (
        <Button
          variant="neutral"
          size="small"
          aria-label={`Mark as Replied: ${name}`}
          disabled={isPending}
          onClick={() => setStatus("inTalks", `${name} marked as replied.`, "reachedOut")}
        >
          Mark as Replied
        </Button>
      )}
      <Button
        variant="text"
        size="small"
        aria-label={isWaiting ? `Undo reaching out to ${name}` : `Undo reply from ${name}`}
        disabled={isPending}
        className={styles.undo}
        onClick={() =>
          isWaiting ? setStatus(null, `${name} is back in Saved People.`) : setStatus("reachedOut", `Waiting for a reply from ${name} again.`)
        }
      >
        Undo
      </Button>
    </div>
  );
}
