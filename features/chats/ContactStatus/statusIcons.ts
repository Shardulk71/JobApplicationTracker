import type { SvgIconProps } from "@mui/material/SvgIcon";
import type { ComponentType } from "react";
import { CalendarIcon, CancelIcon, ClockIcon, ForumIcon, HandshakeIcon } from "@/components/ui/icons/icons";
import type { ChatStatus } from "@/lib/types";

export const STATUS_ICONS: Record<ChatStatus, ComponentType<SvgIconProps>> = {
  reachedOut: ClockIcon,
  inTalks: ForumIcon,
  agreed: CalendarIcon,
  offeredToRefer: HandshakeIcon,
  declined: CancelIcon,
};
