import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import { useId, type FormEvent, type ReactNode } from "react";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import styles from "./FormDialog.module.css";

type FormDialogProps = {
  title: string;
  submitLabel: string;
  onSubmit: () => void;
  onClose: () => void;
  isPending: boolean;
  error?: string;
  /** The fields. */
  children: ReactNode;
};

/** A small form over the page. Render only while open, so it starts fresh each time. */
export function FormDialog({ title, submitLabel, onSubmit, onClose, isPending, error, children }: FormDialogProps) {
  const titleId = useId();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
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
      <form noValidate onSubmit={handleSubmit} className={styles.form}>
        <Typography id={titleId} variant="h3" component="h2">
          {title}
        </Typography>
        {children}
        <ErrorText>{error}</ErrorText>
        <div className={styles.actions}>
          <Button variant="neutral" size="small" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" size="small" loading={isPending} loadingPosition="start">
            {submitLabel}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
