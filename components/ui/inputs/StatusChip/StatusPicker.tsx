import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useState, type ComponentType } from "react";
import type { Tone } from "@/theme/tone";
import styles from "./StatusPicker.module.css";

/** Long enough to see the chosen icon fill with color. */
const CLOSE_DELAY = 300;

export type StatusPickerProps<Status extends string> = {
  /** Who or what has the status, for screen readers. */
  name: string;
  value: Status;
  /** In the order to show them, from first to last. */
  steps: readonly Status[];
  details: Record<Status, { label: string; shortLabel: string; tone: Tone }>;
  icons: Record<Status, ComponentType<SvgIconProps>>;
  /** Called only when a different status is picked. */
  onChange: (status: Status) => void;
  isPending?: boolean;
  /** A text button below the steps, such as "Back to Saved". */
  extraAction?: { label: string; onClick: () => void };
};

type PopoverProps = {
  /** The element to open below. Null when closed. */
  anchor: HTMLElement | null;
  onClose: () => void;
};

/** The statuses in a row, joined by a line. */
export function StatusPicker<Status extends string>({
  name,
  value,
  steps,
  details,
  icons,
  onChange,
  isPending = false,
  extraAction,
  anchor,
  onClose,
}: StatusPickerProps<Status> & PopoverProps) {
  const [picked, setPicked] = useState<Status | null>(null);

  function pick(next: Status | null) {
    // MUI sends null when the current status is pressed again.
    if (next === null) return onClose();
    setPicked(next);
    onChange(next);
    setTimeout(() => {
      onClose();
      setPicked(null);
    }, CLOSE_DELAY);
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
        value={picked ?? value}
        onChange={(_, next: Status | null) => pick(next)}
        disabled={isPending || picked !== null}
        className={styles.steps}
      >
        {steps.map((step) => {
          const { shortLabel, tone } = details[step];
          const Icon: ComponentType<SvgIconProps> = icons[step];
          return (
            <ToggleButton
              key={step}
              value={step}
              autoFocus={step === value}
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
      {extraAction && (
        <Button
          variant="text"
          size="small"
          disabled={isPending}
          onClick={() => {
            onClose();
            extraAction.onClick();
          }}
          className={styles.extraAction}
        >
          {extraAction.label}
        </Button>
      )}
    </Popover>
  );
}
