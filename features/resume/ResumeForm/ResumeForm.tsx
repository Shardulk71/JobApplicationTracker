"use client";

import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import Typography from "@mui/material/Typography";
import { useId, useState, useTransition, type FormEvent } from "react";
import { readResume } from "@/app/(app)/(main)/resume/actions";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { AiNotice } from "@/components/ui/feedback/AiNotice/AiNotice";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { TextInput } from "@/components/ui/inputs/TextInput/TextInput";
import { redactContactDetails, redactResume } from "@/lib/ai/redact";
import { getResumeError } from "@/lib/resume/resume";
import { pluralize } from "@/lib/utils/text";
import styles from "./ResumeForm.module.css";

type ResumeFormProps = {
  /** True when the user already has saved insights. */
  isReplacing: boolean;
  userName: string | null;
};

/**
 * Two steps: remove personal details here in the browser, then let the user read exactly
 * what the AI will get before they agree. The original is never sent to our server, and no text is kept.
 */
export function ResumeForm({ isReplacing, userName }: ResumeFormProps) {
  const showNotice = useNotice();
  const consentErrorId = useId();
  const [text, setText] = useState("");
  const [isCleaned, setIsCleaned] = useState(false);
  const [summary, setSummary] = useState<string>();
  const [hasConsented, setHasConsented] = useState(false);
  const [textError, setTextError] = useState<string>();
  const [consentError, setConsentError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const pasteTitle = isReplacing ? "Replace With a New Resume" : "Paste Your Resume";

  function handleTextChange(value: string) {
    setText(value);
    setTextError(undefined);
    // An empty box means the user is starting again with another resume.
    if (!value.trim()) {
      setIsCleaned(false);
      setSummary(undefined);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = getResumeError(text);
    setTextError(error);
    if (error) {
      event.currentTarget.querySelector("textarea")?.focus();
      return;
    }

    const cleaned = isCleaned ? redactContactDetails(text, userName) : redactResume(text, userName);
    // Edits can add details back. Show the change first, so the user always sees what is sent.
    if (!isCleaned || cleaned.count > 0) {
      setText(cleaned.text);
      setIsCleaned(true);
      setSummary(cleaned.count > 0 ? `${pluralize(cleaned.count, "personal detail")} removed.` : "No contact details found.");
      return;
    }

    if (!hasConsented) {
      setConsentError("Tick the box to continue");
      return;
    }
    startTransition(async () => {
      const result = await readResume(text, hasConsented).catch(() => ({ error: "Could not read your resume. Please try again" }));
      if ("error" in result) {
        setTextError(result.error);
        return;
      }
      showNotice(`${pluralize(result.insightCount, "insight")} saved. Your resume text was not kept.`);
      handleTextChange("");
      setHasConsented(false);
    });
  }

  return (
    <SectionCard title={isCleaned ? "What the AI Will Read" : pasteTitle} titleStyle="compact">
      <AiNotice>
        Google Gemini, an outside AI service, reads this text once to list your skills, jobs, schools and responsibilities.
        Google may use it to improve its products, and people may read it, so leave out anything private.
      </AiNotice>
      <form noValidate onSubmit={handleSubmit} className={styles.form}>
        <TextInput
          label="Resume text"
          name="resume"
          value={text}
          onChange={handleTextChange}
          placeholder="Paste the text of your resume"
          // Tall once cleaned, because the user has to read all of it.
          rows={isCleaned ? 16 : 5}
          required
          error={textError}
        />
        <div className={styles.footer}>
          <div className={styles.beforeSending}>
            <Typography variant="body2" color="textSecondary" role="status">
              {isCleaned
                ? `${summary ?? ""} This check can miss things. Read the text and delete anything else you do not want to share, such as names of people or employers.`.trim()
                : "Next, we remove your name, email, phone, links and address. This happens in your browser."}
            </Typography>
            {isCleaned && (
              <div>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={hasConsented}
                      onChange={(_, checked) => {
                        setHasConsented(checked);
                        setConsentError(undefined);
                      }}
                      slotProps={{
                        input: {
                          "aria-describedby": consentError ? consentErrorId : undefined,
                          "aria-invalid": Boolean(consentError),
                        },
                      }}
                      className={styles.checkbox}
                    />
                  }
                  label="I have read the text above, and I consent to sending it to Google Gemini now, and the insights it finds each time I add a job or draft an answer. When I search for people, my schools and past employers go to Exa, a search service."
                  className={styles.consent}
                />
                {consentError && (
                  <FormHelperText id={consentErrorId} error role="alert">
                    {consentError}
                  </FormHelperText>
                )}
              </div>
            )}
          </div>
          <Button type="submit" variant="contained" size="small" loading={isPending} loadingPosition="start">
            {isPending ? "Reading your resume…" : isCleaned ? "Find My Insights" : "Remove Personal Details"}
          </Button>
        </div>
      </form>
    </SectionCard>
  );
}
