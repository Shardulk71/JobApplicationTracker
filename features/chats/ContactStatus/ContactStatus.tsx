"use client";

import { StatusChip } from "@/components/ui/inputs/StatusChip/StatusChip";
import { useContactStatus } from "@/features/chats/useContactStatus";
import { CHAT_STATUS_STEPS, CHAT_STATUSES } from "@/lib/job/status";
import type { Contact } from "@/lib/types";
import { STATUS_ICONS } from "./statusIcons";

type ContactStatusProps = {
  contact: Contact;
  showIcon?: boolean;
};

/** Where things stand with someone. Press it to change that. */
export function ContactStatus({ contact, showIcon }: ContactStatusProps) {
  const { id, name, status, channel } = contact;
  const { setStatus, isPending } = useContactStatus(id);

  return (
    <StatusChip
      name={name}
      value={status}
      steps={CHAT_STATUS_STEPS}
      details={CHAT_STATUSES}
      icons={STATUS_ICONS}
      onChange={(next) => setStatus(next, `${name} moved to ${CHAT_STATUSES[next].label}.`, status)}
      isPending={isPending}
      extraAction={{ label: "Back to Saved", onClick: () => setStatus(null, `${name} is back in Saved People.`) }}
      showIcon={showIcon}
      // Sample people are not in the database, so their status cannot change.
      isReadOnly={channel !== null}
    />
  );
}
