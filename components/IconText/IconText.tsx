import type { SvgIconProps } from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import type { ComponentType, ReactNode } from "react";
import styles from "./IconText.module.css";

export type IconTextProps = {
  icon: ComponentType<SvgIconProps>;
  tone?: "primary" | "tertiary";
  size?: "small" | "medium";
  title: string;
  children: ReactNode;
};

/** An icon beside a short title and one line of supporting text. */
export function IconText({ icon: Icon, tone = "primary", size = "medium", title, children }: IconTextProps) {
  return (
    <div className={`${styles.root} ${styles[size]}`}>
      <Icon className={`${styles.icon} ${styles[tone]}`} />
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
