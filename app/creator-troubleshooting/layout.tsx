import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Cortex Creator troubleshooting",
  description:
    "Fix common Cortex Creator problems: generation errors, missing templates and project setup issues.",
  canonical: "/creator-troubleshooting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
