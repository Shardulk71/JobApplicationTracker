"use client";

import Button from "@mui/material/Button";
import { useState } from "react";
import type { Contact } from "@/lib/types";
import { NotesDialog } from "./NotesDialog";

type NotesButtonProps = {
  contact: Contact;
  /** For when there are notes already. Use "Edit Notes" where they can be read on the page. */
  savedLabel?: string;
  className?: string;
};

/** Opens the user's notes about someone. */
export function NotesButton({ contact, savedLabel = "View Notes", className }: NotesButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const label = contact.notes ? savedLabel : "Add Notes";

  return (
    <>
      <Button
        variant="text"
        size="small"
        aria-label={`${label}: ${contact.name}`}
        onClick={() => setIsOpen(true)}
        className={className}
      >
        {label}
      </Button>
      {isOpen && <NotesDialog contact={contact} onClose={() => setIsOpen(false)} />}
    </>
  );
}
