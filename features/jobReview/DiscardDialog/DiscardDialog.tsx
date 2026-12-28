import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import { useId } from "react";
import styles from "./DiscardDialog.module.css";

type DiscardDialogProps = {
  open: boolean;
  isPending: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export function DiscardDialog({ open, isPending, onConfirm, onClose }: DiscardDialogProps) {
  const titleId = useId();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby={titleId}
      slotProps={{ paper: { className: styles.discardDialog } }}
    >
      <Typography id={titleId} variant="h3" component="h2">
        Discard This Job?
      </Typography>
      <Typography>This deletes the job and the text read from your screenshot. You cannot undo it.</Typography>
      <div className={styles.actions}>
        <Button variant="neutral" size="small" onClick={onClose}>
          Keep Job
        </Button>
        <Button variant="contained" color="error" size="small" disabled={isPending} onClick={onConfirm}>
          Discard Job
        </Button>
      </div>
    </Dialog>
  );
}
