"use client";

import { useSyncExternalStore } from "react";

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  return hour < 18 ? "Good afternoon" : "Good evening";
}

const subscribe = () => () => {};

/** The server does not know the user's time zone, so it sends "Welcome back" first. */
export function Greeting({ firstName }: { firstName?: string }) {
  const greeting = useSyncExternalStore(subscribe, getTimeGreeting, () => "Welcome back");
  return firstName ? `${greeting}, ${firstName}` : greeting;
}
