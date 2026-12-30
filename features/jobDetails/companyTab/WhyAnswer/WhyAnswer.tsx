"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { draftWhyAnswer } from "@/app/(app)/jobs/[jobId]/prepActions";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { LoadingLines } from "@/components/ui/feedback/LoadingLines/LoadingLines";
import { SparkleIcon } from "@/components/ui/icons/icons";
import { getFirstName } from "@/lib/utils/text";
import { DetailSection } from "../../shared/DetailSection/DetailSection";
import { useJobRequest } from "../../shared/useJobRequest";
import styles from "./WhyAnswer.module.css";

type WhyAnswerProps = {
  jobId: string;
  answer: string | null;
  /** The answer needs a saved post to read. */
  hasPost: boolean;
  /** True when the user's saved resume insights are used too. */
  hasResume: boolean;
  /** People whose chats have not happened yet, so the answer cannot use them. */
  upcomingChatNames: string[];
};

export function WhyAnswer({ jobId, answer, hasPost, hasResume, upcomingChatNames }: WhyAnswerProps) {
  const showNotice = useNotice();
  const { run, isPending, error } = useJobRequest(() => draftWhyAnswer(jobId));

  async function copyAnswer(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      showNotice("Answer copied");
    } catch {
      showNotice("Could not copy. Select the answer and copy it instead.");
    }
  }

  const leftOut = upcomingChatNames.map((name) => `${getFirstName(name)}’s chat is left out until it happens.`);
  const sources = hasResume ? "this job post and your resume insights" : "this job post";

  return (
    <DetailSection
      title="“Why do you want to work here?”"
      aside={
        answer ? (
          <Button variant="text" size="small" onClick={() => copyAnswer(answer)}>
            Copy
          </Button>
        ) : (
          hasPost && (
            <Button variant="contained" size="small" startIcon={<SparkleIcon />} onClick={run} loading={isPending} loadingPosition="start">
              {isPending ? "Drafting…" : "Draft My Answer"}
            </Button>
          )
        )
      }
      className={styles.whyAnswer}
    >
      {answer && <blockquote className={styles.answer}>{answer}</blockquote>}
      {isPending && !answer && <LoadingLines count={6} />}
      <div className={styles.footer}>
        <Typography variant="body2" color="textSecondary" className={styles.note}>
          {answer ? (
            ["AI draft. Check it and make it your own before you use it.", ...leftOut].join(" ")
          ) : hasPost ? (
            <>
              Get a first draft to make your own. Google Gemini, an outside AI service, reads {sources}.
              {!hasResume && (
                <>
                  {" "}
                  <Link href="/resume" className={styles.link}>
                    Add your resume for a more personal answer
                  </Link>
                </>
              )}
            </>
          ) : (
            "A draft needs the job post, and none was saved for this job."
          )}
        </Typography>
        {answer && hasPost && (
          <Button variant="text" size="small" onClick={run} loading={isPending} loadingPosition="start">
            {isPending ? "Drafting…" : "Try Another"}
          </Button>
        )}
      </div>
      <ErrorText>{error}</ErrorText>
    </DetailSection>
  );
}
