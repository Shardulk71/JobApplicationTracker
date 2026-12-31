"use client";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { removeContact, setContactSaved } from "@/app/(app)/jobs/[jobId]/contactActions";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { RemoveButton } from "@/components/ui/actions/RemoveButton/RemoveButton";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { BookmarkFilledIcon, BookmarkIcon, CheckIcon, SendIcon } from "@/components/ui/icons/icons";
import { ContactAvatar } from "@/components/ui/labels/ContactAvatar/ContactAvatar";
import { useContactStatus } from "@/features/chats/useContactStatus";
import { getRoleText } from "@/lib/contacts/coffeeChat";
import { getCommonGround } from "@/lib/contacts/potentialContact";
import type { PotentialContact } from "@/lib/types";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { useJobRequest } from "../../shared/useJobRequest";
import styles from "./ContactRow.module.css";

export function ContactRow({ contact, company }: { contact: PotentialContact; company: string }) {
  const { id, name, profileUrl, source, matches, isSaved } = contact;
  const commonGround = getCommonGround(contact);
  const showNotice = useNotice();
  const save = useJobRequest(async () => {
    const result = await setContactSaved(id, !isSaved);
    // They leave this list, so say where they went.
    if (!result) showNotice(isSaved ? `${name} is back in Find People.` : `${name} saved. Flip the card to see everyone you saved.`);
    return result;
  });
  const { setStatus, isPending: isMoving } = useContactStatus(id);
  const remove = useJobRequest(() => removeContact(id));

  return (
    <li className={styles.contactRow}>
      <ContactAvatar name={name} />
      <div className={styles.content}>
        <div className={styles.header}>
          <Typography variant="subtitle1" component="h3" className={styles.name}>
            {name}
          </Typography>
          {profileUrl && <ExternalLink href={profileUrl} label="Open Profile" description={`Open Profile: ${name}`} />}
          <RemoveButton name={name} onClick={remove.run} />
        </div>
        <Typography variant="body2" color="textSecondary">
          {getRoleText({ ...contact, leftCompany: matches.includes("pastCompany") }, company)}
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
          {/* The next search deletes people who are not saved, so someone the user typed in stays saved. */}
          {source !== "user" && (
            <Tooltip title={isSaved ? "Saved" : "Save"}>
              {/* A tooltip needs something to hold on to while the button is off. */}
              <span>
                <IconButton
                  aria-label={isSaved ? `Remove ${name} from saved` : `Save ${name}`}
                  onClick={save.run}
                  loading={save.isPending}
                  disabled={isMoving}
                  className={clsx(styles.save, isSaved && styles.saved)}
                >
                  {isSaved ? <BookmarkFilledIcon className={styles.saveIcon} /> : <BookmarkIcon className={styles.saveIcon} />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          <Button
            variant="neutral"
            size="small"
            startIcon={<SendIcon />}
            aria-label={`Reached Out: ${name}`}
            onClick={() => setStatus("reachedOut", `${name} moved to Reached Out.`, null)}
            loading={isMoving}
            disabled={save.isPending}
            loadingPosition="start"
          >
            Reached Out
          </Button>
          {source === "user" && (
            <Typography variant="body2" component="span" color="textSecondary">
              Added by you
            </Typography>
          )}
        </div>
        <ErrorText>{save.error ?? remove.error}</ErrorText>
      </div>
    </li>
  );
}
