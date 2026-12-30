import type { SvgIconProps } from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ComponentType, ReactNode } from "react";
import type { Tone } from "@/theme/tone";
import styles from "./IconText.module.css";

export type IconTextProps = {
  icon: ComponentType<SvgIconProps>;
  tone?: Tone;
  size?: "small" | "medium";
  title: string;
  className?: string;
  children: ReactNode;
};

/** An icon beside a short title and supporting text. */
export function IconText({ icon: Icon, tone = "primary", size = "medium", title, className, children }: IconTextProps) {
  return (
    <div data-tone={tone} className={clsx(styles.iconText, size === "small" && styles.small, className)}>
      <Icon className={styles.icon} />
      <div>
        <Typography variant="subtitle1" component="p" className={styles.title}>
          {title}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {children}
        </Typography>
      </div>
    </div>
  );
}
