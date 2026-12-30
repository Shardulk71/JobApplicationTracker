"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState, type FormEvent } from "react";
import { findContacts } from "@/app/(app)/jobs/[jobId]/contactActions";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { LoadingLines } from "@/components/ui/feedback/LoadingLines/LoadingLines";
import { AddIcon, SearchIcon } from "@/components/ui/icons/icons";
import { SearchField } from "@/components/ui/inputs/SearchField/SearchField";
import { getSearchLinks } from "@/lib/contacts/contactSearch";
import type { Job, PotentialContact } from "@/lib/types";
import { useJobRequest } from "../../shared/useJobRequest";
import { AddContactDialog } from "./AddContactDialog";
import { ContactRow } from "./ContactRow";
import styles from "./ContactFinder.module.css";

/** Keeps the card short. Saved people come first, so they are always in view. */
const FIRST_SHOWN = 4;

type ContactFinderProps = {
  job: Pick<Job, "id" | "company">;
  contacts: PotentialContact[];
  defaultQuery: string;
};

/** Finds people to talk to about one job. One set of words works for all three searches, and everyone ends up in one list. */
export function ContactFinder({ job, contacts, defaultQuery }: ContactFinderProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [showsAll, setShowsAll] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { run, isPending, error } = useJobRequest(() => findContacts(job.id, query));

  const links = getSearchLinks(query);
  const visibleContacts = showsAll ? contacts : contacts.slice(0, FIRST_SHOWN);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    run();
  }

  return (
    <SectionCard title={`Find People at ${job.company}`} titleStyle="compact" className={styles.contactFinder}>
      <form onSubmit={handleSubmit} className={styles.search}>
        <SearchField label="Role, company, city or school" value={query} onChange={setQuery} className={styles.searchField} />
        <Button type="submit" variant="contained" size="small" startIcon={<SearchIcon />} loading={isPending} loadingPosition="start">
          {isPending ? "Searching…" : "Find People"}
        </Button>
      </form>
      <div className={styles.elsewhere}>
        <Typography variant="body2" component="span" color="textSecondary">
          Same search on
        </Typography>
        <ExternalLink href={links.google} label="Google" />
        <ExternalLink href={links.linkedIn} label="LinkedIn" />
        <Button variant="text" size="small" startIcon={<AddIcon />} onClick={() => setIsAdding(true)} className={styles.add}>
          Add Someone
        </Button>
      </div>
      <ErrorText>{error}</ErrorText>
      {isPending && <LoadingLines count={3} />}
      {contacts.length === 0 ? (
        !isPending && (
          <Typography variant="body2" color="textSecondary">
            No one here yet. Find People searches public profiles with Exa, an outside service that gets only the words
            above. For people you find on Google or LinkedIn, use Add Someone.
          </Typography>
        )
      ) : (
        <>
          <ul aria-label="People" className={styles.contacts}>
            {visibleContacts.map((contact) => (
              <ContactRow key={contact.id} contact={contact} company={job.company} />
            ))}
          </ul>
          {contacts.length > FIRST_SHOWN && (
            <Button variant="tonal" size="small" onClick={() => setShowsAll(!showsAll)}>
              {showsAll ? "Show Fewer" : `Show ${contacts.length - FIRST_SHOWN} More`}
            </Button>
          )}
          <Typography variant="body2" color="textSecondary">
            Details come from public profiles and may be out of date. A new search replaces people you have not saved.
          </Typography>
        </>
      )}
      {isAdding && <AddContactDialog jobId={job.id} onClose={() => setIsAdding(false)} />}
    </SectionCard>
  );
}
