"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { addJob } from "@/app/(app)/(main)/jobs/new/actions";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { AiNotice } from "@/components/ui/feedback/AiNotice/AiNotice";
import { TextInput } from "@/components/ui/inputs/TextInput/TextInput";
import { parseJobLink } from "@/lib/job/jobLink";
import { getPostError } from "@/lib/jobPost/jobPost";
import { getReviewPath } from "@/lib/routes";
import styles from "./PasteJobCard.module.css";

type PasteJobCardProps = {
  /** Height of the text box, in lines. */
  rows: number;
  /** True when the user's saved resume insights are sent with each post, which they agreed to. */
  hasResume: boolean;
};

/** The main way to add a job: paste the text of the post. */
export function PasteJobCard({ rows, hasResume }: PasteJobCardProps) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState<string>();
  const [linkError, setLinkError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const postError = getPostError(text);
    const source = parseJobLink(link);
    const newLinkError = "error" in source ? source.error : undefined;
    setError(postError);
    setLinkError(newLinkError);
    if (postError || newLinkError) {
      event.currentTarget.querySelector<HTMLElement>(`[name=${postError ? "jobPost" : "jobLink"}]`)?.focus();
      return;
    }
    startTransition(async () => {
      const result = await addJob(text, link).catch(() => ({ error: "Could not add the job. Please try again" }));
      if ("error" in result) setError(result.error);
      else router.push(getReviewPath(result.jobId));
    });
  }

  return (
    <SectionCard title="Paste a Job Post" titleStyle="compact" className={styles.pasteJobCard}>
      <Typography variant="body2" color="textSecondary">
        Copy the whole post from LinkedIn, Indeed or a company site. You check the details next.
      </Typography>
      <form noValidate onSubmit={handleSubmit} className={styles.form}>
        <TextInput
          label="Job post"
          name="jobPost"
          value={text}
          onChange={(value) => {
            setText(value);
            setError(undefined);
          }}
          placeholder="Paste the job title, company and full description"
          rows={rows}
          required
          error={error}
        />
        <TextInput
          label="Link to the post (optional)"
          name="jobLink"
          value={link}
          onChange={(value) => {
            setLink(value);
            setLinkError(undefined);
          }}
          placeholder="https://"
          error={linkError}
        />
        <AiNotice>
          Google Gemini, an outside AI service, reads this post{hasResume && " and your resume insights"}. Leave out
          anything private.{" "}
          <Link href="/resume" className={styles.link}>
            {hasResume ? "See your insights" : "Add your resume to get match suggestions"}
          </Link>
        </AiNotice>
        <Button type="submit" variant="contained" size="small" loading={isPending} loadingPosition="start" className={styles.submit}>
          {isPending ? "Reading the post…" : "Add Job"}
        </Button>
      </form>
    </SectionCard>
  );
}
