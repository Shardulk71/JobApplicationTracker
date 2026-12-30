import { AddIcon, MailLockIcon, MailReadIcon, PersonSearchIcon, VerifiedUserIcon } from "@/components/ui/icons/icons";
import type { IconTextProps } from "@/components/ui/labels/IconText/IconText";
import { APP_NAME } from "@/lib/site";

type Item = Pick<IconTextProps, "icon" | "tone" | "title"> & { text: string };

export const FEATURES: Item[] = [
  { icon: AddIcon, title: "Paste a Job Post", text: "Its details are filled in for you" },
  { icon: PersonSearchIcon, title: "Scoped Leads", text: "Zero outreach mix-ups" },
  { icon: MailReadIcon, tone: "tertiary", title: "Gmail Pulse", text: "1-line reply summaries" },
];

export const PRIVACY_NOTES: Item[] = [
  {
    icon: VerifiedUserIcon,
    title: "Zero password storage",
    text: `Google handles authentication. ${APP_NAME} only receives your name, email, and avatar.`,
  },
  {
    icon: MailLockIcon,
    tone: "tertiary",
    title: "Gmail sync is separate & opt-in",
    text: "Signing in does not read your inbox. You can enable read-only reply tracking later in Settings.",
  },
];
