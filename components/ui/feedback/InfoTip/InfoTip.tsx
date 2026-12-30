import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import clsx from "clsx";
import { HelpIcon } from "@/components/ui/icons/icons";
import styles from "./InfoTip.module.css";

type InfoTipProps = {
  /** What the tip is about, for screen readers, such as "About these results". */
  label: string;
  text: string;
  className?: string;
};

/** A small icon that explains something on hover, focus or tap. Never put something here that the user must know. */
export function InfoTip({ label, text, className }: InfoTipProps) {
  return (
    <Tooltip title={text} describeChild arrow enterTouchDelay={0} leaveTouchDelay={8000}>
      <IconButton aria-label={label} className={clsx(styles.infoTip, className)}>
        <HelpIcon className={styles.icon} />
      </IconButton>
    </Tooltip>
  );
}
