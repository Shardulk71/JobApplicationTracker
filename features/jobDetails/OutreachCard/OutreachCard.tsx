"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import { useId, useState } from "react";
import { Carousel } from "@/components/ui/cards/Carousel/Carousel";
import { AddIcon } from "@/components/ui/icons/icons";
import type { Contact, Job } from "@/lib/types";
import { AddContactDialog } from "../shared/AddContactDialog/AddContactDialog";
import styles from "./OutreachCard.module.css";
import { OutreachContact } from "./OutreachContact";

type OutreachCardProps = {
  job: Pick<Job, "id" | "company">;
  /** Only the people contacted about this job. */
  contacts: Contact[];
};

/** Everyone the user messaged about this job, two at a time. */
export function OutreachCard({ job, contacts }: OutreachCardProps) {
  const titleId = useId();
  const [isLogging, setIsLogging] = useState(false);

  return (
    <Card component="section" aria-labelledby={titleId} className={styles.outreachCard}>
      <Carousel
        variant="cards"
        heading={
          <Typography id={titleId} variant="h4" component="h2">
            Reached Out <span className={styles.count}>({contacts.length})</span>
          </Typography>
        }
        label="People you reached out to"
        aside={
          <Button variant="neutral" size="small" startIcon={<AddIcon />} onClick={() => setIsLogging(true)}>
            Log Outreach
          </Button>
        }
        emptyText="You have not contacted anyone about this job yet."
      >
        {contacts.map((contact) => (
          <OutreachContact key={contact.id} company={job.company} contact={contact} />
        ))}
      </Carousel>
      {isLogging && <AddContactDialog jobId={job.id} hasReachedOut onClose={() => setIsLogging(false)} />}
    </Card>
  );
}
