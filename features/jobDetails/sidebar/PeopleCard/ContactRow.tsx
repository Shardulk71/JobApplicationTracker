"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { removeContact, saveContact } from "@/app/(app)/jobs/[jobId]/contactActions";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { RemoveButton } from "@/components/ui/actions/RemoveButton/RemoveButton";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { BookmarkIcon, CheckIcon } from "@/components/ui/icons/icons";
import { ContactAvatar } from "@/components/ui/labels/ContactAvatar/ContactAvatar";
import { getCommonGround } from "@/lib/contacts/potentialContact";
import type { PotentialContact } from "@/lib/types";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { useJobRequest } from "../../shared/useJobRequest";
import styles from "./ContactRow.module.css";

export function ContactRow({ contact, company }: { contact: PotentialContact; company: string }) {
  const { id, name, role, profileUrl, source, matches, isSaved } = contact;
  const commonGround = getCommonGround(contact);
  const showNotice = useNotice();
  const save = useJobRequest(async () => {
    const result = await saveContact(id);
    // They leave this list, so say where they went.
    if (!result) showNotice(`${name} saved. Flip the card to see everyone you saved.`);
    return result;
  });
  const remove = useJobRequest(() => removeContact(id));

  return (
    <li className={styles.contactRow}>
      <ContactAvatar name={name} />
      <div className={styles.content}>
        <Typography variant="subtitle1" component="h3">
          {name}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {role ?? "Role not confirmed"}
          {/* Everyone else in the list works there now. */}
          {matches.includes("pastCompany") && ` · Used to work at ${company}`}
        </Typography>
        {commonGround.length > 0 && (
          <ul aria-label="In common" className={styles.matches}>
            {commonGround.map((label) => (
              <li key={label} data-tone="tertiary" className={styles.match}>
                <CheckIcon className={styles.matchIcon} />
                {label}
              </li>
            ))}
          </ul>
        )}
        <div className={styles.actions}>
          {!isSaved && (
            <Button
              variant="neutral"
              size="small"
              startIcon={<BookmarkIcon />}
              aria-label={`Save ${name}`}
              onClick={save.run}
              loading={save.isPending}
              loadingPosition="start"
            >
              Save
            </Button>
          )}
          {source === "user" && (
            <Typography variant="body2" component="span" color="textSecondary">
              Added by you
            </Typography>
          )}
          {profileUrl && <ExternalLink href={profileUrl} label="Open Profile" />}
        </div>
        <ErrorText>{save.error ?? remove.error}</ErrorText>
      </div>
      <RemoveButton name={name} onClick={remove.run} />
    </li>
  );
}
