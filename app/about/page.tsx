import AboutComponent from "@/components/about";
import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next/types";

export const metadata: Metadata = constructMetadata({
  title: "About Cortex – Frankenstein-Labs",
  description:
    "Cortex is built by Frankenstein-Labs: an open source AI code editor, the people behind it and the ideas that guide the product.",
  absoluteTitle: true,
  canonical: "/about",
});

export default function About() {
  return (
    <>
      <AboutComponent />
    </>
  );
}
