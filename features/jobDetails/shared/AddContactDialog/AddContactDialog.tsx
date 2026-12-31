"use client";

import { useState } from "react";
import { addContact } from "@/app/(app)/jobs/[jobId]/contactActions";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { TextInput } from "@/components/ui/inputs/TextInput/TextInput";
import { FormDialog } from "@/components/ui/feedback/FormDialog/FormDialog";
import { useJobRequest } from "../useJobRequest";

type AddContactDialogProps = {
  jobId: string;
  /** True when the user already messaged them, so they go straight to Reached Out. */
  hasReachedOut?: boolean;
  onClose: () => void;
};

/** Adds someone the user found elsewhere. Render only while open, so it starts empty each time. */
export function AddContactDialog({ jobId, hasReachedOut = false, onClose }: AddContactDialogProps) {
  const showNotice = useNotice();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const { run, isPending, error } = useJobRequest(async () => {
    const result = await addContact(jobId, { name, role, profileUrl }, hasReachedOut);
    if (!result) {
      onClose();
      showNotice(
        hasReachedOut ? `${name.trim()} added to Reached Out.` : `${name.trim()} saved. Flip the card to see everyone you saved.`,
      );
    }
    return result;
  });

  return (
    <FormDialog
      title={hasReachedOut ? "Log Outreach" : "Add Someone"}
      submitLabel={hasReachedOut ? "Add to Reached Out" : "Add Person"}
      onSubmit={run}
      onClose={onClose}
      isPending={isPending}
      error={error}
    >
      <TextInput label="Name" name="contactName" value={name} onChange={setName} required autoFocus />
      <TextInput label="Role (optional)" name="contactRole" value={role} onChange={setRole} />
      <TextInput
        label="Profile link (optional)"
        name="profileUrl"
        value={profileUrl}
        onChange={setProfileUrl}
        placeholder="linkedin.com/in/name"
      />
    </FormDialog>
  );
}
