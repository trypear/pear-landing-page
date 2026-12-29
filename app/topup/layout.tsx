import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Top up Cortex Credits",
  description:
    "Buy Cortex Credits to keep using AI features after your monthly plan allowance runs out, with fixed credit packs or custom amounts.",
  canonical: "/topup",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
