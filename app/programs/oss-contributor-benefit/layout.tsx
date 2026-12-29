import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Open source contributor program",
  description:
    "How contributing to the open source Cortex codebase earns contributors a free month of Cortex.",
  canonical: "/programs/oss-contributor-benefit",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
