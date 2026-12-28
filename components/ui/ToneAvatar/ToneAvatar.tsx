import Avatar from "@mui/material/Avatar";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Tone } from "@/theme/tone";
import styles from "./ToneAvatar.module.css";

type ToneAvatarProps = {
  tone?: Tone;
  /** Use "circle" for people and "square" for companies and icons. */
  shape?: "circle" | "square";
  size?: "small" | "medium";
  className?: string;
  /** Initials or an icon. */
  children: ReactNode;
};

/** Decorative: the name or title beside it carries the meaning. */
export function ToneAvatar({ tone = "primary", shape = "circle", size = "small", className, children }: ToneAvatarProps) {
  return (
    <Avatar
      aria-hidden="true"
      data-tone={tone}
      className={clsx(styles.toneAvatar, styles[size], shape === "square" && styles.square, className)}
    >
      {children}
    </Avatar>
  );
}
