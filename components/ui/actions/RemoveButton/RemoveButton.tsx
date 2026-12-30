import IconButton from "@mui/material/IconButton";
import clsx from "clsx";
import { CloseIcon } from "../../icons/icons";
import styles from "./RemoveButton.module.css";

type RemoveButtonProps = {
  /** What gets removed, for screen readers. */
  name: string;
  onClick: () => void;
  className?: string;
};

/** A small X that removes one item from a list. */
export function RemoveButton({ name, onClick, className }: RemoveButtonProps) {
  return (
    <IconButton aria-label={`Remove ${name}`} onClick={onClick} className={clsx(styles.removeButton, className)}>
      <CloseIcon className={styles.icon} />
    </IconButton>
  );
}
