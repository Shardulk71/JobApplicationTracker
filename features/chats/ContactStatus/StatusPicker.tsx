"use client";

import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useState } from "react";
import { useContactStatus } from "@/features/chats/useContactStatus";
import { CHAT_STATUS_STEPS, CHAT_STATUSES } from "@/lib/job/status";
import type { ChatStatus, Contact } from "@/lib/types";
import { STATUS_ICONS } from "./statusIcons";
import styles from "./StatusPicker.module.css";

/** Long enough to see the chosen icon fill with color. */
const CLOSE_DELAY = 300;

type StatusPickerProps = {
  contact: Contact;
  /** The element to open below. Null when closed. */
  anchor: HTMLElement | null;
  onClose: () => void;
};

/** The steps of a coffee chat in a row, to pick how far things got. */
export function StatusPicker({ contact, anchor, onClose }: StatusPickerProps) {
  const { id, name, status } = contact;
  const { setStatus, isPending } = useContactStatus(id);
  const [picked, setPicked] = useState<ChatStatus | null>(null);

  function pick(next: ChatStatus | null) {
    // MUI sends null when the current status is pressed again.
    if (next === null) return onClose();
    setPicked(next);
    setStatus(next, `${name} moved to ${CHAT_STATUSES[next].label}.`, status);
    setTimeout(() => {
      onClose();
      setPicked(null);
    }, CLOSE_DELAY);
  }

  function moveBack() {
    onClose();
    setStatus(null, `${name} is back in Saved People.`);
  }

  return (
    <Popover
      open={anchor !== null}
      anchorEl={anchor}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      transformOrigin={{ vertical: "top", horizontal: "center" }}
      slotProps={{ paper: { className: styles.paper, role: "dialog", "aria-label": `Status for ${name}` } }}
    >
      <ToggleButtonGroup
        exclusive
        aria-label="Status"
        value={picked ?? status}
        onChange={(_, next: ChatStatus | null) => pick(next)}
        disabled={isPending || picked !== null}
        className={styles.steps}
      >
        {CHAT_STATUS_STEPS.map((step) => {
          const { shortLabel, tone } = CHAT_STATUSES[step];
          const Icon = STATUS_ICONS[step];
          return (
            <ToggleButton
              key={step}
              value={step}
              autoFocus={step === status}
              disableRipple
              data-tone={tone}
              classes={{ selected: styles.selected }}
              className={styles.step}
            >
              <span className={styles.circle}>
                <Icon className={styles.icon} />
              </span>
              {shortLabel}
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
      <Button variant="text" size="small" disabled={isPending} onClick={moveBack} className={styles.back}>
        Back to Saved
      </Button>
    </Popover>
  );
}
