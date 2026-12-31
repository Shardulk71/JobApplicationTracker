"use client";

import { useTransition } from "react";
import { setContactStatus } from "@/app/(app)/jobs/[jobId]/contactActions";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import type { ChatStatus } from "@/lib/types";

type TrackedStatus = Extract<ChatStatus, "reachedOut" | "inTalks"> | null;

/** Records how far the user got with someone. Problems show as a notice, because the row may be gone by then. */
export function useContactStatus(contactId: string) {
  const showNotice = useNotice();
  const [isPending, startTransition] = useTransition();

  /** Leave out undoTo when the step itself is an undo. */
  function setStatus(status: TrackedStatus, message: string, undoTo?: TrackedStatus) {
    startTransition(async () => {
      const result = await setContactStatus(contactId, status).catch(() => ({ error: "Something went wrong. Please try again" }));
      if (result) return showNotice(result.error);
      showNotice(message, undoTo === undefined ? undefined : { label: "Undo", onClick: () => setStatus(undoTo, "Undone.") });
    });
  }

  return { setStatus, isPending };
}
