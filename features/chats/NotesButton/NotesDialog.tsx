"use client";

import { useState } from "react";
import { setContactNotes } from "@/app/(app)/jobs/[jobId]/contactActions";
import { FormDialog } from "@/components/ui/feedback/FormDialog/FormDialog";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { TextInput } from "@/components/ui/inputs/TextInput/TextInput";
import { useJobRequest } from "@/features/jobDetails/shared/useJobRequest";
import type { Contact } from "@/lib/types";

/** Render only while open, so it starts from the saved notes each time. */
export function NotesDialog({ contact, onClose }: { contact: Contact; onClose: () => void }) {
  const showNotice = useNotice();
  const [notes, setNotes] = useState(contact.notes ?? "");
  const { run, isPending, error } = useJobRequest(async () => {
    const result = await setContactNotes(contact.id, notes);
    if (!result) {
      onClose();
      showNotice("Notes saved.");
    }
    return result;
  });

  return (
    <FormDialog title={contact.name} submitLabel="Save Notes" onSubmit={run} onClose={onClose} isPending={isPending} error={error}>
      <TextInput
        label="Notes"
        name="notes"
        value={notes}
        onChange={setNotes}
        placeholder="What to ask, what they told you, what to do next"
        rows={8}
        autoFocus
      />
    </FormDialog>
  );
}
