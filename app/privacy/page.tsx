// src/app/privacy-policy/page.tsx
import PrivacyPolicyComponent from "@/components/privacy-policy";
import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next/types";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy",
  description:
    "How Cortex and Frankenstein-Labs collect, use and protect personal data on this website, and the choices you have.",
  canonical: "/privacy",
});

export default function PrivacyPolicy() {
  return (
    <>
      <PrivacyPolicyComponent />
    </>
  );
}
