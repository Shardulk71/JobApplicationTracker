"use client";

import { useState, useTransition } from "react";

/** What a server action returns: an error to show, or nothing when it worked and the page refreshes itself. */
type RequestResult = { error: string } | undefined;

/** Runs a slow request for a job, such as asking the AI, and keeps its progress and any error. */
export function useJobRequest(request: () => Promise<RequestResult>) {
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function run() {
    setError(undefined);
    startTransition(async () => {
      const result = await request().catch(() => ({ error: "Something went wrong. Please try again" }));
      if (result) setError(result.error);
    });
  }
  return { run, isPending, error };
}
