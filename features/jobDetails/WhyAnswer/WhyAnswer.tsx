"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";
import { getFirstName } from "@/lib/text";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./WhyAnswer.module.css";

type WhyAnswerProps = {
  answer: string | null;
  /** People whose chats have not happened yet, so the answer cannot use them. */
  upcomingChatNames: string[];
};

export function WhyAnswer({ answer, upcomingChatNames }: WhyAnswerProps) {
  const showNotice = useNotice();

  async function copyAnswer(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      showNotice("Answer copied");
    } catch {
      showNotice("Could not copy. Select the answer and copy it instead.");
    }
  }

  const leftOut = upcomingChatNames.map((name) => `${getFirstName(name)}’s chat is left out until it happens.`);

  return (
    <DetailSection
      title="“Why do you want to work here?”"
      aside={
        answer && (
          <Button variant="tonal" size="small" onClick={() => copyAnswer(answer)}>
            Copy Answer
          </Button>
        )
      }
      className={styles.whyAnswer}
    >
      {answer && <blockquote className={styles.answer}>“{answer}”</blockquote>}
      <Typography variant="body2" color="textSecondary">
        {answer
          ? ["Built from the job post and your resume.", ...leftOut, "Names appear only if you approve them."].join(" ")
          : "No answer yet. It will use only the job post, your resume and your chat notes."}
      </Typography>
    </DetailSection>
  );
}
