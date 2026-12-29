import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Troubleshooting",
  description:
    "Troubleshooting guide for Cortex: installation, sign-in and editor issues, and where to get help.",
  canonical: "/troubleshooting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
