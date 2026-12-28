"use client";

import Button, { type ButtonProps } from "@mui/material/Button";
import Link from "next/link";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";

type ActionButtonProps = Pick<ButtonProps, "variant" | "color" | "size" | "startIcon" | "endIcon" | "className"> & {
  label: string;
  /** Leave out until the destination exists. The button then says it is not available yet. */
  href?: string;
};

/** A button that opens a page, or explains that the feature is still to come. */
export function ActionButton({ label, href, size = "small", ...buttonProps }: ActionButtonProps) {
  const showNotice = useNotice();

  if (href) {
    return (
      <Button component={Link} href={href} size={size} {...buttonProps}>
        {label}
      </Button>
    );
  }
  return (
    <Button size={size} onClick={() => showNotice(`"${label}" is not available yet`)} {...buttonProps}>
      {label}
    </Button>
  );
}
