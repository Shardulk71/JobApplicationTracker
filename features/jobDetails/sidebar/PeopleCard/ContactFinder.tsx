"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState, type FormEvent } from "react";
import { findContacts } from "@/app/(app)/jobs/[jobId]/contactActions";
import { ExternalLink } from "@/components/ui/actions/ExternalLink/ExternalLink";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { InfoTip } from "@/components/ui/feedback/InfoTip/InfoTip";
import { ErrorText } from "@/components/ui/feedback/ErrorText/ErrorText";
import { LoadingLines } from "@/components/ui/feedback/LoadingLines/LoadingLines";
import { AddIcon, FlipIcon, GoogleIcon, LinkedInIcon, SearchIcon } from "@/components/ui/icons/icons";
import { SearchField } from "@/components/ui/inputs/SearchField/SearchField";
import { hasBackground, type Background } from "@/lib/contacts/background";
import { getGoogleSearchUrl, getLinkedInSearchUrl, type SearchScope } from "@/lib/contacts/contactSearch";
import { hasSharedPast } from "@/lib/contacts/potentialContact";
import type { Job, PotentialContact } from "@/lib/types";
import { useJobRequest } from "../../shared/useJobRequest";
import { AddContactDialog } from "./AddContactDialog";
import { ContactRow } from "./ContactRow";
import styles from "./ContactFinder.module.css";

type ContactFinderProps = {
  job: Pick<Job, "id" | "company">;
  /** Results the user has not saved. */
  found: PotentialContact[];
  savedCount: number;
  defaultQuery: string;
  /** The user's schools and past employers. The first search looks for people who share one. */
  background: Background;
  onFlip: () => void;
};

/** Finds people to talk to about one job. Anyone saved or added moves to the back of the card. */
export function ContactFinder({ job, found, savedCount, defaultQuery, background, onFlip }: ContactFinderProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [isAdding, setIsAdding] = useState(false);
  const [lastSearch, setLastSearch] = useState<SearchScope>("shared");
  const shared = useJobRequest(() => findContacts(job.id, query, "shared"));
  const everyone = useJobRequest(() => findContacts(job.id, query, "everyone"));

  const isPending = shared.isPending || everyone.isPending;
  const { error } = lastSearch === "shared" ? shared : everyone;
  const isPersonal = hasBackground(background);
  const includesEveryone = found.some((contact) => !hasSharedPast(contact));
  // Offered again when a new search finds nobody, even if the list still shows everyone from an earlier one.
  const sharedFailed = lastSearch === "shared" && shared.error !== undefined;
  const canWiden = isPersonal && (sharedFailed || (found.length > 0 && !includesEveryone));

  // The links look for the same people as the list.
  const linkScope: SearchScope = includesEveryone ? "everyone" : "shared";

  const places = [...background.schools, ...background.employers].join(", ");
  const tip = includesEveryone
    ? `People you have something in common with come first. They went to or worked at ${places}.`
    : `You have something in common with these people. They went to or worked at ${places}. To see others, choose Include Everyone.`;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLastSearch("shared");
    shared.run();
  }

  function handleWiden() {
    setLastSearch("everyone");
    everyone.run();
  }

  return (
    <SectionCard
      title="Find People"
      titleStyle="compact"
      aside={
        <div className={styles.aside}>
          {isPersonal && <InfoTip label="About these results" text={tip} />}
          <Button variant="tonal" size="small" startIcon={<FlipIcon />} onClick={onFlip}>
            Saved
            <span className={styles.count}>{savedCount}</span>
          </Button>
        </div>
      }
      className={styles.contactFinder}
    >
      <form onSubmit={handleSubmit} className={styles.search}>
        <SearchField label="Role, company or city" value={query} onChange={setQuery} className={styles.searchField} />
        <Button type="submit" variant="contained" size="small" startIcon={<SearchIcon />} loading={shared.isPending} disabled={isPending} loadingPosition="start">
          {shared.isPending ? "Searching…" : "Find People"}
        </Button>
      </form>
      <div className={styles.elsewhere}>
        <ExternalLink
          href={getLinkedInSearchUrl(query, background, linkScope)}
          label="LinkedIn"
          description="Search on LinkedIn"
          icon={<LinkedInIcon />}
        />
        <ExternalLink
          href={getGoogleSearchUrl(query, background, linkScope)}
          label="Google"
          description="Search on Google"
          icon={<GoogleIcon />}
        />
        <Button variant="text" size="small" startIcon={<AddIcon />} onClick={() => setIsAdding(true)} className={styles.add}>
          Add Someone
        </Button>
      </div>
      <ErrorText>{error}</ErrorText>
      {background.schools.length === 0 && (isPersonal || found.length > 0) && (
        <Typography variant="body2" color="textSecondary">
          We do not know your school yet. Add your resume again on My Resume to find people who went there.
        </Typography>
      )}
      {isPending && <LoadingLines count={3} />}
      {found.length === 0 ? (
        !isPending && (
          <Typography variant="body2" color="textSecondary">
            {isPersonal
              ? "Finds people who share a school or past employer with you. Exa, an outside service, gets the words above and those school and employer names from My Resume, never your own name. The LinkedIn and Google links use them too."
              : "Searches public profiles with Exa, an outside service that gets only the words above. To look for people from your schools and past employers, add your resume on My Resume."}{" "}
            LinkedIn and Google results cannot be shown here, so use Add Someone for people you find there.
          </Typography>
        )
      ) : (
        <>
          <ul aria-label="People" className={styles.contacts}>
            {found.map((contact) => (
              <ContactRow key={contact.id} contact={contact} company={job.company} />
            ))}
          </ul>
          <Typography variant="body2" color="textSecondary">
            Details come from public profiles and may be out of date. A new search replaces this list.
          </Typography>
        </>
      )}
      {canWiden && (
        <Button variant="tonal" size="small" onClick={handleWiden} loading={everyone.isPending} disabled={isPending} loadingPosition="start" className={styles.widen}>
          {everyone.isPending ? "Searching…" : "Include Everyone"}
        </Button>
      )}
      {isAdding && <AddContactDialog jobId={job.id} onClose={() => setIsAdding(false)} />}
    </SectionCard>
  );
}
