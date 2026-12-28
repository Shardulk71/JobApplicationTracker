import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ChatSummary } from "@/lib/summary";
import styles from "./ReplyRate.module.css";

type ReplyRateProps = {
  chats: ChatSummary;
  className?: string;
};

export function ReplyRate({ chats, className }: ReplyRateProps) {
  if (chats.replyRate === null) return null;

  return (
    <Typography variant="body2" color="textSecondary" className={clsx(styles.replyRate, className)}>
      Reply rate: <strong className={styles.value}>{chats.replyRate}%</strong> ({chats.replied} of {chats.reachedOut}{" "}
      replied)
    </Typography>
  );
}
