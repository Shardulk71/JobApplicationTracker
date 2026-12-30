"use client";

import { useState } from "react";
import { FlipCard } from "@/components/ui/cards/FlipCard/FlipCard";
import type { Background } from "@/lib/contacts/background";
import type { Job, PotentialContact } from "@/lib/types";
import { ContactFinder } from "./ContactFinder";
import { SavedPeople } from "./SavedPeople";

type PeopleCardProps = {
  job: Pick<Job, "id" | "company">;
  /** Found or saved, but not messaged yet. */
  contacts: PotentialContact[];
  defaultQuery: string;
  background: Background;
};

/** Finds people for one job, and flips to show the ones the user saved. */
export function PeopleCard({ job, contacts, defaultQuery, background }: PeopleCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const saved = contacts.filter((contact) => contact.isSaved);

  return (
    <FlipCard
      isFlipped={isFlipped}
      front={
        <ContactFinder
          job={job}
          found={contacts.filter((contact) => !contact.isSaved)}
          savedCount={saved.length}
          defaultQuery={defaultQuery}
          background={background}
          onFlip={() => setIsFlipped(true)}
        />
      }
      back={<SavedPeople company={job.company} saved={saved} onFlip={() => setIsFlipped(false)} />}
    />
  );
}
