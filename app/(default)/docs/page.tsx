import Link from "next/link";
import { Metadata } from "next/types";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Documentation",
  description:
    "Install Cortex, connect an AI model, work with AI chat in the editor, and learn how to contribute to the open source project.",
  canonical: "/docs",
});

const sections = [
  {
    id: "get-started",
    title: "Get started",
    description:
      "Install Cortex, pick a plan and sign in with your account to unlock the editor features.",
    links: [
      { label: "Download and pricing", href: "/pricing" },
      { label: "Sign in", href: "/signin" },
      { label: "Create an account", href: "/signup" },
    ],
  },
  {
    id: "product",
    title: "Product guides",
    description:
      "Cortex Creator, Agent, Chat and Router share the same context layer. Each guide covers setup and common workflows.",
    links: [
      { label: "Pay as you go", href: "/pay-as-you-go" },
      { label: "Beta program", href: "/programs/beta-tester" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description:
      "Fixes for installation, authentication and model provider issues, plus the FAQ for billing questions.",
    links: [
      { label: "Troubleshooting guide", href: "/troubleshooting" },
      { label: "Creator troubleshooting", href: "/creator-troubleshooting" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    id: "contributors",
    title: "Contributing 101",
    description:
      "Cortex is open source. Start with a good first issue, then follow the pull request template. Contributors can apply for the open source benefit program.",
    links: [
      {
        label: "Source code",
        href: "https://github.com/Frankenstein-Labs/cortex-code",
        external: true,
      },
      {
        label: "Open issues",
        href: "https://github.com/Frankenstein-Labs/cortex-code/issues",
        external: true,
      },
      {
        label: "OSS contributor benefit",
        href: "/programs/oss-contributor-benefit",
      },
    ],
  },
];

export default function Docs() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto max-w-4xl px-6 pb-16 pt-32">
        <h1 className="mb-4 text-4xl font-bold">Documentation</h1>
        <p className="mb-16 max-w-2xl text-base text-muted-foreground">
          Everything you need to install Cortex, connect a model provider and
          contribute back to the project.
        </p>
        <div className="space-y-4">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-32 rounded-xl border border-border bg-surface p-6"
            >
              <h2 className="mb-3 text-xl font-bold text-card-foreground">
                {section.title}
              </h2>
              <p className="mb-5 text-base text-muted-foreground">
                {section.description}
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-brand underline decoration-brand-border underline-offset-4 hover:text-brand-hover"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-brand underline decoration-brand-border underline-offset-4 hover:text-brand-hover"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
