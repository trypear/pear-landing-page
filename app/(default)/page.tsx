import LandingPage from "@/components/landing-page";
import { constructMetadata } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  canonical: "/",
});

export default function Home() {
  return <LandingPage />;
}
