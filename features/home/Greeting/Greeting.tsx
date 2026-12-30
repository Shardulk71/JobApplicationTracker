"use client";

import { useSyncExternalStore } from "react";
import { getTimeGreeting } from "@/lib/utils/text";

const subscribe = () => () => {};

/** The server does not know the user's time zone, so it sends "Welcome back" first. */
export function Greeting({ firstName }: { firstName?: string }) {
  const greeting = useSyncExternalStore(subscribe, () => getTimeGreeting(new Date()), () => "Welcome back");
  return firstName ? `${greeting}, ${firstName}` : greeting;
}
