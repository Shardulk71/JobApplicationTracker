"use client";

import Chip from "@mui/material/Chip";
import { useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons/icons";
import { CHAT_STATUSES } from "@/lib/job/status";
import type { Contact } from "@/lib/types";
import styles from "./ContactStatus.module.css";
import { STATUS_ICONS } from "./statusIcons";
import { StatusPicker } from "./StatusPicker";

type ContactStatusProps = {
  contact: Contact;
  /** Adds the same icon as in the row of statuses. */
  showIcon?: boolean;
};

/** Where things stand with someone. Press it to change that. */
export function ContactStatus({ contact, showIcon = false }: ContactStatusProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const { label, tone } = CHAT_STATUSES[contact.status];
  const StatusIcon = STATUS_ICONS[contact.status];
  const icon = showIcon ? <StatusIcon className={styles.icon} /> : undefined;

  // Sample people are not in the database, so their status cannot change.
  if (contact.channel !== null) {
    return <Chip icon={icon} label={label} size="small" data-tone={tone} className={styles.chip} />;
  }

  return (
    <>
      <Chip
        component="button"
        type="button"
        size="small"
        icon={icon}
        label={
          <span className={styles.label}>
            {label}
            <ChevronDownIcon className={styles.arrow} />
          </span>
        }
        data-tone={tone}
        data-open={anchor !== null || undefined}
        aria-haspopup="dialog"
        aria-expanded={anchor !== null}
        aria-label={`${label}. Change status for ${contact.name}`}
        onClick={(event) => setAnchor(event.currentTarget)}
        className={styles.chip}
      />
      <StatusPicker contact={contact} anchor={anchor} onClose={() => setAnchor(null)} />
    </>
  );
}
