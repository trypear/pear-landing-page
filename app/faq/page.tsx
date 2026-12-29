import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next/types";
import React from "react";
import FAQComponent from "@/components/faq";

export const metadata: Metadata = constructMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Cortex accounts, Cortex Credits, privacy, the open source editor and how to reach the Frankenstein-Labs team.",
  canonical: "/faq",
});

export default async function FAQ() {
  return <FAQComponent />;
}
