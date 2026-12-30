import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { getNextStep } from "@/lib/contacts/nextStep";
import type { Contact } from "@/lib/types";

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
