"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState, type FormEvent } from "react";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import { TextInput } from "@/components/ui/TextInput/TextInput";
import { getPostError } from "@/lib/jobPost";
import styles from "./PasteJobCard.module.css";

type PasteJobCardProps = {
  /** Height of the text box, in lines. */
  rows: number;
};

/** The main way to add a job: paste the text of the post. */
export function PasteJobCard({ rows }: PasteJobCardProps) {
  const showNotice = useNotice();
  const [text, setText] = useState("");
  const [error, setError] = useState<string>();

  // TODO: send the text to a server action that reads the details, then open the review screen.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const postError = getPostError(text);
    setError(postError);
    if (postError) event.currentTarget.querySelector("textarea")?.focus();
    else showNotice("Reading job posts is not available yet. Your text was not sent or saved.");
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
        <Button type="submit" variant="contained" size="small" className={styles.submit}>
          Add Job
        </Button>
      </form>
    </SectionCard>
  );
}
