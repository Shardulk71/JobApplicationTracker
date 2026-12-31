import Typography from "@mui/material/Typography";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { NotesButton } from "@/features/chats/NotesButton/NotesButton";
import type { Contact } from "@/lib/types";
import styles from "./ContactNotes.module.css";

/** The user's private notes about someone, in full. */
export function ContactNotes({ contact }: { contact: Contact }) {
  const { notes, channel } = contact;
  // Sample people are not in the database, so notes about them cannot be saved.
  const isSample = channel !== null;

  return (
    <SectionCard title="Notes" aside={!isSample && <NotesButton contact={contact} savedLabel="Edit Notes" />}>
      {notes ? (
        <Typography variant="body1" className={styles.notes}>
          {notes}
        </Typography>
      ) : (
        <Typography variant="body2" color="textSecondary">
          {isSample ? "Sample people have no notes." : "No notes yet. Add what to ask, what they told you or what to do next."}
        </Typography>
      )}
    </SectionCard>
  );
}
