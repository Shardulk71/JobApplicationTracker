"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import { useId, useState, type FormEvent } from "react";
import { addContact } from "@/app/(app)/jobs/[jobId]/contactActions";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { TextInput } from "@/components/ui/inputs/TextInput/TextInput";
import { useJobRequest } from "../../shared/useJobRequest";
import styles from "./AddContactDialog.module.css";

/** Render only while open, so it starts empty each time. */
export function AddContactDialog({ jobId, onClose }: { jobId: string; onClose: () => void }) {
  const titleId = useId();
  const showNotice = useNotice();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const { run, isPending, error } = useJobRequest(async () => {
    const result = await addContact(jobId, { name, role, profileUrl });
    if (!result) {
      onClose();
      showNotice(`${name.trim()} saved. Flip the card to see everyone you saved.`);
    }
    return result;
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    run();
  }

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby={titleId}
      slotProps={{ paper: { className: styles.paper } }}
    >
      <form noValidate onSubmit={handleSubmit} className={styles.addContactDialog}>
        <Typography id={titleId} variant="h3" component="h2">
          Add Someone
        </Typography>
        <TextInput label="Name" name="contactName" value={name} onChange={setName} required autoFocus />
        <TextInput label="Role (optional)" name="contactRole" value={role} onChange={setRole} />
        <TextInput
          label="Profile link (optional)"
          name="profileUrl"
          value={profileUrl}
          onChange={setProfileUrl}
          placeholder="linkedin.com/in/name"
        />
        <ErrorText>{error}</ErrorText>
        <div className={styles.actions}>
          <Button variant="neutral" size="small" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" size="small" loading={isPending} loadingPosition="start">
            Add Person
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
