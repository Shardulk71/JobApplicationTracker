import type { ReactNode } from "react";
import { NoticeProvider } from "@/components/ui/feedback/Notice/NoticeProvider";
import { requireUser } from "@/lib/server/auth";

/** Wraps every signed-in page. Each page must still call requireUser itself. */
export default async function SignedInLayout({ children }: { children: ReactNode }) {
  await requireUser();

  return <NoticeProvider>{children}</NoticeProvider>;
}
