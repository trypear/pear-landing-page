// src/app/privacy-policy-app/page.tsx
import PrivacyPolicyAppComponent from "@/components/privacy-policy-app";
import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next/types";

export const metadata: Metadata = constructMetadata({
  title: "App Privacy Policy",
  description:
    "How the Cortex desktop application handles your code, telemetry and local data.",
  canonical: "/privacy-app",
});

export default function PrivacyPolicy() {
  return (
    <>
      <PrivacyPolicyAppComponent />
    </>
  );
}
