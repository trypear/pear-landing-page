import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Cortex beta tester program",
  description:
    "Join the Cortex beta tester program: early access to new features and a direct line to the Frankenstein-Labs team.",
  canonical: "/programs/beta-tester",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
