import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { FlipIcon } from "@/components/ui/icons/icons";
import type { PotentialContact } from "@/lib/types";
import { ContactRow } from "./ContactRow";
import styles from "./SavedPeople.module.css";

type SavedPeopleProps = {
  company: string;
  saved: PotentialContact[];
  onFlip: () => void;
};

/** The people the user saved for this job but has not messaged yet. */
export function SavedPeople({ company, saved, onFlip }: SavedPeopleProps) {
  return (
    <SectionCard
      title={`Saved People (${saved.length})`}
      titleStyle="compact"
      aside={
        <Button variant="tonal" size="small" startIcon={<FlipIcon />} onClick={onFlip}>
          Find People
        </Button>
      }
      className={styles.savedPeople}
    >
      {saved.length === 0 ? (
        <Typography variant="body2" color="textSecondary">
          Nobody saved for this job yet. Save someone from Find People and they will show here.
        </Typography>
      ) : (
        <ul aria-label="Saved" className={styles.saved}>
          {saved.map((contact) => (
            <ContactRow key={contact.id} contact={contact} company={company} />
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
