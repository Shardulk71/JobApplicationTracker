import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { WorkIcon } from "@/components/ui/icons/icons";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "My Jobs" };

export default async function JobsPage() {
  await requireUser();

  return (
    <>
      <PageHeading title="My Jobs" />
      <EmptyState
        icon={<WorkIcon />}
        title="This Page Is Coming Next"
        description="For now, you can see your activity on Home."
        action={<ActionButton label="Go to Home" href="/" variant="tonal" />}
      />
    </>
  );
}
