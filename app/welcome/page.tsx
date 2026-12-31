import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { EmailSection } from "@/features/landing/EmailSection/EmailSection";
import { HeroSection } from "@/features/landing/HeroSection/HeroSection";
import { JobSection } from "@/features/landing/JobSection/JobSection";
import landing from "@/features/landing/landing.module.css";
import { LandingHeader } from "@/features/landing/LandingHeader/LandingHeader";
import { MotionArea } from "@/features/landing/motion/MotionArea";
import { PeopleSection } from "@/features/landing/PeopleSection/PeopleSection";
import { PrepSection } from "@/features/landing/PrepSection/PrepSection";
import { PrivacySection } from "@/features/landing/PrivacySection/PrivacySection";
import { StartSection } from "@/features/landing/StartSection/StartSection";
import { getUser } from "@/lib/server/auth";
import { APP_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${APP_NAME} · Every job. Every reply. One place.` },
  description: "Track your applications, see how well you match, and find people who can help you get in.",
  alternates: { canonical: "/" },
};

/** What signed-out visitors see at "/". proxy.ts shows it there, so the address stays the same. */
export default async function WelcomePage() {
  if (await getUser()) redirect("/");

  return (
    <MotionArea>
      <div className={landing.page}>
        <LandingHeader />
        <main>
          <HeroSection />
          <JobSection />
          <EmailSection />
          <PeopleSection />
          <PrepSection />
          <PrivacySection />
          <StartSection />
        </main>
      </div>
    </MotionArea>
  );
}
