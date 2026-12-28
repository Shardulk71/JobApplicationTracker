import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { ForumIcon } from "@/components/ui/icons/icons";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Coffee Chats" };

export default async function ChatsPage() {
  await requireUser();

  return (
    <>
      <PageHeading title="Coffee Chats" />
      <EmptyState
        icon={<ForumIcon />}
        title="This Page Is Coming Next"
        description="For now, you can see your activity on Home."
        action={<ActionButton label="Go to Home" href="/" variant="tonal" />}
      />
    </>
  );
}
