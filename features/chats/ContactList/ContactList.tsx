"use client";

import Button from "@mui/material/Button";
import { useState } from "react";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { CardGrid } from "@/components/ui/cards/CardGrid/CardGrid";
import { EmptyState } from "@/components/ui/feedback/EmptyState/EmptyState";
import { ForumIcon } from "@/components/ui/icons/icons";
import { StatusFilter } from "@/components/ui/inputs/StatusFilter/StatusFilter";
import { ContactCard, type ContactWithJob } from "@/features/chats/ContactCard/ContactCard";
import { filterByStatus, type StatusFilter as StatusFilterValue } from "@/lib/job/filter";
import { CHAT_STATUS_ORDER, CHAT_STATUSES } from "@/lib/job/status";
import { countByStatus } from "@/lib/summary";
import type { ChatStatus } from "@/lib/types";

/** The status filter and contact cards on the Coffee Chats page. */
export function ContactList({ contacts }: { contacts: ContactWithJob[] }) {
  const [status, setStatus] = useState<StatusFilterValue<ChatStatus>>("all");

  if (contacts.length === 0) {
    return (
      <EmptyState
        icon={<ForumIcon />}
        title="No Coffee Chats Yet"
        description="Open a job and find people who work there. They will show here once you reach out."
        action={<ActionButton label="Go to My Jobs" href="/jobs" variant="contained" />}
      />
    );
  }

  const counts = countByStatus(contacts, CHAT_STATUS_ORDER);
  const visibleContacts = filterByStatus(contacts, status);

  return (
    <>
      <StatusFilter
        statuses={CHAT_STATUS_ORDER}
        details={CHAT_STATUSES}
        counts={counts}
        value={status}
        onChange={setStatus}
      />
      {visibleContacts.length === 0 ? (
        <EmptyState
          icon={<ForumIcon />}
          title="No Contacts Here"
          description="Nobody has this status right now."
          action={
            <Button variant="tonal" size="small" onClick={() => setStatus("all")}>
              Show All Contacts
            </Button>
          }
        />
      ) : (
        <CardGrid label="Contacts">
          {visibleContacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </CardGrid>
      )}
    </>
  );
}
