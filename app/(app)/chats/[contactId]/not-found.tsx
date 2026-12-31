import { PageContent } from "@/components/layout/PageContent/PageContent";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { EmptyState } from "@/components/ui/feedback/EmptyState/EmptyState";
import { ForumIcon } from "@/components/ui/icons/icons";

/** Shown after "Back to Saved" too, and for another user's contact, so the page never reveals that they exist. */
export default function ContactNotFound() {
  return (
    <PageContent>
      <EmptyState
        icon={<ForumIcon />}
        title="Not in Your Coffee Chats"
        description="If you moved them back, they are in Saved People on the job page."
        action={<ActionButton label="Back to Coffee Chats" href="/chats" variant="contained" />}
      />
    </PageContent>
  );
}
