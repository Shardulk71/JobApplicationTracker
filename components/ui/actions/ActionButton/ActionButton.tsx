"use client";

import Button, { type ButtonProps } from "@mui/material/Button";
import Link from "next/link";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import styles from "./ActionButton.module.css";

type ActionButtonProps = Pick<
  ButtonProps,
  "variant" | "color" | "size" | "startIcon" | "className" | "aria-label"
> & {
  label: string;
  /** Leave out until the destination exists. The button then says it is not available yet. */
  href?: string;
  /** Use for buttons that open another page. */
  showArrow?: boolean;
};

/** A button that opens a page, or explains that the feature is still to come. */
export function ActionButton({ label, href, showArrow = false, size = "small", ...buttonProps }: ActionButtonProps) {
  const showNotice = useNotice();
  const endIcon = showArrow && <span className={styles.arrow}>→</span>;

  if (href) {
    return (
      <Button component={Link} href={href} size={size} endIcon={endIcon} {...buttonProps}>
        {label}
      </Button>
    );
  }
  return (
    <Button
      size={size}
      endIcon={endIcon}
      onClick={() => showNotice(`"${label}" is not available yet`)}
      {...buttonProps}
    >
      {label}
    </Button>
  );
}
