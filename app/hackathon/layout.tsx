import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Cortex hackathon",
  description:
    "Information about the Cortex hackathon organised by Frankenstein-Labs: how to join and what participants can win.",
  canonical: "/hackathon",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
