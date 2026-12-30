"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { removeContact, saveContact } from "@/app/(app)/jobs/[jobId]/contactActions";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { RemoveButton } from "@/components/ui/actions/RemoveButton/RemoveButton";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { BookmarkIcon, CheckIcon } from "@/components/ui/icons/icons";
import { ContactAvatar } from "@/components/ui/labels/ContactAvatar/ContactAvatar";
import { getMatchLabel } from "@/lib/contacts/potentialContact";
import type { PotentialContact } from "@/lib/types";
import { useJobRequest } from "../../shared/useJobRequest";
import styles from "./ContactRow.module.css";

export function ContactRow({ contact, company }: { contact: PotentialContact; company: string }) {
  const { id, name, role, profileUrl, source, matches, isSaved } = contact;
  const save = useJobRequest(() => saveContact(id));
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
        </Typography>
        {matches.length > 0 && (
          <ul aria-label="In common" className={styles.matches}>
            {matches.map((match) => (
              <li key={match} data-tone={match === "pastCompany" ? "neutral" : "tertiary"} className={styles.match}>
                <CheckIcon className={styles.matchIcon} />
                {getMatchLabel(match, company)}
              </li>
            ))}
          </ul>
        )}
        <div className={styles.actions}>
          {isSaved ? (
            <span data-tone="primary" className={styles.saved}>
              <BookmarkIcon className={styles.matchIcon} />
              {source === "user" ? "Added by you" : "Saved"}
            </span>
          ) : (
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
          {profileUrl && <ExternalLink href={profileUrl} label="Open Profile" />}
        </div>
        <ErrorText>{save.error ?? remove.error}</ErrorText>
      </div>
      <RemoveButton name={name} onClick={remove.run} />
    </li>
  );
}
