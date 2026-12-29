import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Usage-based billing",
  description:
    "How Cortex usage-based billing works: monthly Cortex Credits, top-ups and pay-as-you-go overage.",
  canonical: "/pay-as-you-go",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
