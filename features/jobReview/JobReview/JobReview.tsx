"use client";

import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useId, useState, useTransition, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { discardJob, saveReview } from "@/app/(app)/jobs/[jobId]/review/actions";
import { PageContent } from "@/components/layout/PageContent/PageContent";
import { ConfirmDialog } from "@/components/ui/feedback/ConfirmDialog/ConfirmDialog";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { TextInput } from "@/components/ui/inputs/TextInput/TextInput";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { JobTopBar } from "@/features/jobDetails/JobTopBar/JobTopBar";
import { DetailSection } from "@/features/jobDetails/shared/DetailSection/DetailSection";
import { ReviewLabel } from "@/features/jobs/ReviewLabel/ReviewLabel";
import { countUnanswered } from "@/lib/job/match";
import {
  getFieldsToCheck,
  getReviewDetails,
  REVIEW_FIELDS,
  type ReviewDetails,
  type ReviewField,
  type ReviewSkill,
} from "@/lib/job/review";
import { JOB_STATUSES } from "@/lib/job/status";
import type { Job, PostTextLine } from "@/lib/types";
import { joinParts } from "@/lib/utils/text";
import { PostText } from "../PostText/PostText";
import { SkillReview } from "../SkillReview/SkillReview";
import styles from "./JobReview.module.css";

/** A job cannot be saved without the fields that have a requiredMessage. */
const FIELDS: Record<ReviewField, { label: string; requiredMessage?: string }> = {
  title: { label: "Job title", requiredMessage: "Add a job title" },
  company: { label: "Company", requiredMessage: "Add a company" },
  location: { label: "Location" },
  salary: { label: "Salary" },
  workplace: { label: "Work type" },
  deadline: { label: "Deadline" },
};

type JobReviewProps = {
  job: Job;
  postText: PostTextLine[] | null;
  hasResume: boolean;
};

/** Lets the user fix what was read from a job post, then confirm the job. */
export function JobReview({ job, postText, hasResume }: JobReviewProps) {
  const router = useRouter();
  const showNotice = useNotice();
  const formId = useId();
  const [details, setDetails] = useState<ReviewDetails>(() => getReviewDetails(job));
  const [skills, setSkills] = useState<ReviewSkill[]>(() => job.skills.map((skill) => ({ ...skill, original: skill })));
  const [showsAll, setShowsAll] = useState(false);
  const [isDiscarding, setIsDiscarding] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [notFound] = useState(() => getFieldsToCheck(details));
  const fieldsToCheck = getFieldsToCheck(details);
  const { label, tone } = JOB_STATUSES[job.status];

  /** Returns to My Jobs when the change is saved. Otherwise the user keeps their edits and can try again. */
  function finish(change: Promise<boolean>, successNotice: string, errorNotice: string) {
    startTransition(async () => {
      const isDone = await change.catch(() => false);
      showNotice(isDone ? successNotice : errorNotice);
      if (!isDone) return;
      router.push("/jobs");
      router.refresh();
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missingField = fieldsToCheck.find((field) => FIELDS[field].requiredMessage);
    if (missingField) {
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${missingField}"]`)?.focus();
      return;
    }
    if (countUnanswered(skills) > 0) {
      showNotice("Answer every item first, or remove the ones that do not matter.");
      // The blank item may be in the shortened list, so it must be on the page before it can get focus.
      flushSync(() => setShowsAll(true));
      document.querySelector<HTMLButtonElement>("[data-unanswered] [role=group] button")?.focus();
      return;
    }
    finish(saveReview(job.id, { details, skills }), "Job saved.", "Could not save the job. Please try again.");
  }

  function discard() {
    setIsDiscarding(false);
    finish(discardJob(job.id), "Job discarded.", "Could not discard the job. Please try again.");
  }

  return (
    <>
      <JobTopBar
        title="Check the Details"
        labels={
          <>
            <StatusLabel tone={tone} size="small">
              {label}
            </StatusLabel>
            <ReviewLabel />
          </>
        }
        subtitle={joinParts([details.title, details.company])}
      >
        <div className={styles.actions}>
          <Button variant="neutral" size="small" disabled={isPending} onClick={() => setIsDiscarding(true)}>
            Discard
          </Button>
          <Button type="submit" form={formId} variant="contained" size="small" disabled={isPending}>
            Save Job
          </Button>
        </div>
      </JobTopBar>
      <PageContent>
        <div className={styles.columns}>
          <div className={styles.cards}>
            <Card className={styles.review}>
              <DetailSection
                title="Job Details"
                description="We filled these in from the job post. Fix anything that looks wrong"
                aside={
                  <Typography
                    variant="overline"
                    component="span"
                    role="status"
                    color={fieldsToCheck.length > 0 ? "secondary" : "textSecondary"}
                  >
                    {fieldsToCheck.length > 0 ? `${fieldsToCheck.length} to check` : "All filled in"}
                  </Typography>
                }
                className={styles.details}
              >
                {/* Skills stay outside the form, so submitting the skill dialog does not save the job. */}
                <form id={formId} noValidate onSubmit={handleSubmit} className={styles.fields}>
                  {REVIEW_FIELDS.map((field) => {
                    const { label: fieldLabel, requiredMessage } = FIELDS[field];
                    const isBlank = fieldsToCheck.includes(field);
                    return (
                      <TextInput
                        key={field}
                        label={fieldLabel}
                        name={field}
                        value={details[field]}
                        onChange={(value) => setDetails((current) => ({ ...current, [field]: value }))}
                        placeholder={notFound.includes(field) ? "Not found in the job post" : undefined}
                        required={Boolean(requiredMessage)}
                        warning={isBlank ? "Not confirmed. Add it or leave it blank" : undefined}
                        error={isBlank ? requiredMessage : undefined}
                      />
                    );
                  })}
                </form>
              </DetailSection>
            </Card>
            <Card className={styles.review}>
              <SkillReview
                skills={skills}
                hasResume={hasResume}
                showsAll={showsAll}
                onShowAll={() => setShowsAll(true)}
                onChange={setSkills}
              />
            </Card>
          </div>
          <div className={styles.post}>
            <PostText lines={postText} className={styles.postCard} />
          </div>
        </div>
      </PageContent>
      <ConfirmDialog
        open={isDiscarding}
        title="Discard This Job?"
        message="This deletes the job and the text of its post. You cannot undo it."
        confirmLabel="Discard Job"
        cancelLabel="Keep Job"
        isPending={isPending}
        onConfirm={discard}
        onClose={() => setIsDiscarding(false)}
      />
    </>
  );
}
