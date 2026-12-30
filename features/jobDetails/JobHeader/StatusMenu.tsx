"use client";

import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useId, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons/icons";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { JOB_STATUS_ORDER, JOB_STATUSES } from "@/lib/job/status";
import type { JobStatus } from "@/lib/types";
import styles from "./StatusMenu.module.css";

type StatusMenuProps = {
  status: JobStatus;
  disabled?: boolean;
  /** Called only when a different status is chosen. */
  onChange: (status: JobStatus) => void;
};

export function StatusMenu({ status, disabled, onChange }: StatusMenuProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const buttonId = useId();
  const menuId = useId();
  const isOpen = anchor !== null;

  function choose(nextStatus: JobStatus) {
    setAnchor(null);
    if (nextStatus !== status) onChange(nextStatus);
  }

  return (
    <>
      <Button
        id={buttonId}
        variant="neutral"
        size="small"
        disabled={disabled}
        endIcon={<ChevronDownIcon />}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        Change Status
      </Button>
      <Menu
        id={menuId}
        anchorEl={anchor}
        open={isOpen}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ list: { "aria-labelledby": buttonId } }}
      >
        {JOB_STATUS_ORDER.map((option) => (
          <MenuItem
            key={option}
            role="menuitemradio"
            aria-checked={option === status}
            selected={option === status}
            onClick={() => choose(option)}
            className={styles.option}
          >
            <StatusLabel tone={JOB_STATUSES[option].tone} size="small">
              {JOB_STATUSES[option].label}
            </StatusLabel>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
