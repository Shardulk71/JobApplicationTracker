import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { FlipIcon } from "@/components/ui/icons/icons";
import styles from "./FlipFooter.module.css";

type FlipFooterProps = {
  icon?: ReactNode;
  buttonLabel: string;
  onFlip: () => void;
  children: ReactNode;
};

/** The bottom row on both sides of the pipeline card. */
export function FlipFooter({ icon, buttonLabel, onFlip, children }: FlipFooterProps) {
  return (
    <div className={styles.flipFooter}>
      <div className={styles.note}>
        {icon}
        <Typography variant="body2" color="textSecondary">
          {children}
        </Typography>
      </div>
      <Button variant="text" size="small" endIcon={<FlipIcon />} onClick={onFlip}>
        {buttonLabel}
      </Button>
    </div>
  );
}
