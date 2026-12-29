import LandingPage from "@/components/landing-page";
import { SoftwareApplicationJsonLd } from "@/components/structured-data";
import { constructMetadata } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Cortex – AI Coding Platform | Frankenstein-Labs",
  description:
    "Cortex is an AI coding platform by Frankenstein-Labs: an open source code editor that keeps the task, the code and the decisions connected.",
  canonical: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <LandingPage />
      <SoftwareApplicationJsonLd />
    </>
  );
}
