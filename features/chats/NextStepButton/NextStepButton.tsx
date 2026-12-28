import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import type { Contact } from "@/lib/types";

/** The most useful next step. The app cannot see LinkedIn replies, so the user marks them. */
function getNextStep({ status, channel }: Contact) {
  if (status === "agreed") return "Prep Notes";
  if (status === "declined") return "Archive";
  return channel === "linkedin" ? "Mark as Replied" : "Reply";
}

type NextStepButtonProps = {
  contact: Contact;
  className?: string;
};

export function NextStepButton({ contact, className }: NextStepButtonProps) {
  const nextStep = getNextStep(contact);

  return (
    <ActionButton
      label={nextStep}
      aria-label={`${nextStep}: ${contact.name}`}
      variant={contact.status === "agreed" ? "contained" : "neutral"}
      className={className}
    />
  );
}
