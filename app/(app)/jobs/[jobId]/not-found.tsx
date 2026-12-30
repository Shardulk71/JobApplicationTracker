import { PageContent } from "@/components/layout/PageContent/PageContent";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { EmptyState } from "@/components/ui/feedback/EmptyState/EmptyState";
import { SearchIcon } from "@/components/ui/icons/icons";

/** Also shown for another user's job, so the page never reveals that it exists. */
export default function JobNotFound() {
  return (
    <PageContent>
      <EmptyState
        icon={<SearchIcon />}
        title="Job Not Found"
        description="It may have been deleted, or the link may be wrong."
        action={<ActionButton label="Back to My Jobs" href="/jobs" variant="contained" />}
      />
    </PageContent>
  );
}
