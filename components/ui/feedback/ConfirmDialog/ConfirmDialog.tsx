import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import { useId } from "react";
import styles from "./ConfirmDialog.module.css";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  /** What will happen, and that it cannot be undone. */
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  isPending: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

/** Asks before something is permanently deleted. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  isPending,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const titleId = useId();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby={titleId}
      slotProps={{ paper: { className: styles.confirmDialog } }}
    >
      <Typography id={titleId} variant="h3" component="h2">
        {title}
      </Typography>
      <Typography>{message}</Typography>
      <div className={styles.actions}>
        <Button variant="neutral" size="small" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button variant="contained" color="error" size="small" disabled={isPending} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
