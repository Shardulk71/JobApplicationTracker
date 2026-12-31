import type { SvgIconProps } from "@mui/material/SvgIcon";
import type { ComponentType } from "react";
import { BookmarkIcon, CalendarIcon, CancelIcon, CelebrationIcon, ForumIcon, SendIcon } from "@/components/ui/icons/icons";
import type { JobStatus } from "@/lib/types";

/** Talking, meeting and closed have the same icons as for coffee chats. */
export const JOB_STATUS_ICONS: Record<JobStatus, ComponentType<SvgIconProps>> = {
  saved: BookmarkIcon,
  applied: SendIcon,
  screening: ForumIcon,
  interviewing: CalendarIcon,
  offer: CelebrationIcon,
  rejected: CancelIcon,
};
