import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  FileCheck2,
  FolderGit2,
  ImagePlus,
  KeyRound,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

import Image from "next/image";

const workflow = [
  {
    number: "01",
    title: "Understand",
    description:
      "Build a shared picture of the task, the codebase and its constraints.",
    icon: ScanSearch,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Review the proposed approach and approve it before any code is written.",
    icon: FileCheck2,
    gate: "Human approval",
  },
  {
    number: "03",
    title: "Modify",
    description:
      "Make a focused change that stays connected to the original intent.",
    icon: FolderGit2,
  },
  {
    number: "04",
    title: "Verify",
    description:
      "Inspect the result against the task, checks and expected behavior.",
    icon: Check,
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "Review what changed, then choose whether it is ready to ship.",
    icon: ArrowUpRight,
    gate: "Your decision",
  },
];

const principles = [
  {
    number: "01",
    title: "Context is named",
    body: "Make clear which project material informs a proposed change, instead of hiding the source of context.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Access stays in view",
    body: "Treat permissions as deliberate, visible choices that can be narrowed or revoked.",
    icon: KeyRound,
  },
  {
    number: "03",
    title: "Changes are reviewable",
    body: "Keep the diff readable and reserve irreversible actions for an explicit human confirmation.",
    icon: ShieldCheck,
  },
];

function CapturePlaceholder({
  label,
  caption,
  className = "",
}: {
  label: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure
      className={`relative isolate flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-[#cad6cb] bg-[#f4f7f1] p-5 sm:min-h-[340px] sm:p-7 ${className}`}
      aria-label={`${label}: temporary placeholder for an authentic Cortex editor screenshot`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 15%, rgba(32, 139, 90, .13), transparent 35%), linear-gradient(135deg, transparent 48%, rgba(32, 139, 90, .06) 48.2%, transparent 48.7%), linear-gradient(45deg, transparent 63%, rgba(32, 139, 90, .06) 63.2%, transparent 63.7%)",
          backgroundSize: "auto, 46px 46px, 62px 62px",
        }}
      />
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.19em] text-[#496352] sm:text-xs">
          {label}
        </span>
        <span className="bg-white/70 rounded-full border border-[#b6c9bb] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#496352] sm:text-[10px]">
          Screenshot slot
        </span>
      </div>
      <div className="mx-auto flex max-w-xs flex-col items-center py-8 text-center">
        <div className="bg-white/80 mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-[#c4d5c8] text-[#14784c] shadow-sm">
          <ImagePlus aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <p className="text-base font-semibold tracking-tight text-[#183325] sm:text-lg">
          Authentic editor imagery goes here
        </p>
        <p className="mt-2 max-w-[28ch] text-sm leading-6 text-[#64736a]">
          Reserved for a real Cortex screenshot supplied by the team.
        </p>
      </div>
      <figcaption className="flex items-center gap-2 border-t border-[#d7e0d8] pt-3 font-mono text-[9px] uppercase tracking-[0.13em] text-[#68786e] sm:text-[10px]">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#218b5b]"
        />
        {caption}
      </figcaption>
    </figure>
  );
}

export default function LandingPage() {
  return (
    <div
      id="cortex-home"
      className="overflow-hidden bg-[#fbfcf9] text-[#17251d]"
    >
      <section
        id="top"
        aria-labelledby="hero-title"
        className="relative mx-auto max-w-[1280px] scroll-mt-24 px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:grid lg:min-h-[690px] lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14 lg:px-12 lg:pb-24 lg:pt-36"
      >
        <div className="relative z-10 max-w-[620px]">
          <div className="bg-white/80 mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#c9d9cc] px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#355b42] sm:text-[11px]">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#26905e] opacity-30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#218b5b]" />
            </span>
            Product vision · In progress
          </div>

          <h1
            id="hero-title"
            className="max-w-[12ch] text-[clamp(2.85rem,7vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-[#14251b]"
          >
            An editor that understands the work,
            <span className="text-[#19824f]"> not just the file.</span>
          </h1>
          <p className="mt-7 max-w-[52ch] text-base leading-7 text-[#58665c] sm:text-lg sm:leading-8">
            Cortex is exploring a more thoughtful way to build software: keep
            the task, the code and the decisions connected from first question
            to final review.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#workflow"
              className="text-white inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#173e2a] px-6 text-sm font-semibold transition-colors hover:bg-[#205438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#218b5b] focus-visible:ring-offset-2"
            >
              Explore the workflow
              <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link
              href="/about"
              className="bg-white inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#cbd5cc] px-6 text-sm font-semibold text-[#26392c] transition-colors hover:border-[#91ae98] hover:bg-[#f3f7f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#218b5b] focus-visible:ring-offset-2"
            >
              About Cortex
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-5 max-w-[56ch] text-xs leading-5 text-[#6b776e] sm:text-sm">
            A product vision in progress. No launch date announced; concepts
            shown here are not a list of currently available features.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-0">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#dcece0] blur-3xl"
          />
          <figure className="overflow-hidden rounded-[1.4rem] border border-[#cad6cb] bg-[#0b1e20] p-1.5 shadow-[0_24px_70px_rgba(18,53,34,0.16)]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1rem] bg-[#071719]">
              <Image
                src="/images/cortex-editor-workspace.jpg"
                alt="Dark Cortex editor workspace with a file explorer, central green mark and preview panel."
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 pb-2.5 pt-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c2ddc9]">
                Editor workspace
              </span>
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#a9bdb0] sm:text-[10px]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#4bae72]"
                />
                Authentic editor screenshot
              </span>
            </figcaption>
          </figure>
          <div className="mt-3 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#758278] sm:text-[10px]">
            <span>Media area 01 / 02</span>
            <span>Second authentic capture pending</span>
          </div>
        </div>
      </section>

      <section
        id="workflow"
        aria-labelledby="workflow-title"
        className="text-white scroll-mt-20 bg-[#143a28]"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="border-white/15 mb-12 flex flex-col gap-6 border-b pb-9 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9cd2ad] sm:text-xs">
                A proposed working loop
              </p>
              <h2
                id="workflow-title"
                className="mt-4 max-w-[17ch] text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl"
              >
                From intent to a reviewed change.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#d1e0d5] sm:text-base sm:leading-7">
              A concept for keeping each action tied to the goal—and keeping the
              developer in control at every decision point.
            </p>
          </div>

          <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map(
              ({ number, title, description, icon: Icon, gate }, index) => (
                <li
                  key={number}
                  className={`border-white/20 relative border-t py-6 sm:px-5 sm:py-7 lg:min-h-[260px] lg:border-l lg:border-t-0 lg:px-6 lg:first:border-l-0 ${index === 0 ? "sm:pl-0 lg:pl-0" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.14em] text-[#9cd2ad]">
                      {number}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 text-[#9cd2ad]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="mt-7 text-xl font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[28ch] text-sm leading-6 text-[#d1e0d5]">
                    {description}
                  </p>
                  {gate && (
                    <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#83bf96]/50 bg-[#24543a] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] text-[#c4e4cd]">
                      <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5" />
                      {gate}
                    </p>
                  )}
                </li>
              ),
            )}
          </ol>
          <div className="border-white/15 bg-white/[0.04] mt-5 flex items-start gap-3 rounded-xl border p-4 sm:mt-7 sm:p-5">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[#9cd2ad]"
            />
            <p className="text-xs leading-5 text-[#d1e0d5] sm:text-sm sm:leading-6">
              <span className="text-white font-semibold">
                Human review is part of the concept, not an afterthought.
              </span>{" "}
              The plan comes before edits; delivery remains an explicit choice.
            </p>
          </div>
        </div>
      </section>

      <section
        id="vision"
        aria-labelledby="vision-title"
        className="scroll-mt-20 border-b border-[#e5eae4] bg-[#f5f7f3]"
      >
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-20 lg:px-12 lg:py-24">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#45805a] sm:text-xs">
              Designed around the work
            </p>
            <h2
              id="vision-title"
              className="mt-4 max-w-[13ch] text-3xl font-medium leading-tight tracking-[-0.045em] text-[#172b1e] sm:text-5xl"
            >
              Context should be useful, visible and yours to control.
            </h2>
            <p className="mt-5 max-w-[46ch] text-sm leading-7 text-[#5b6a60] sm:text-base">
              Cortex Lab’s vision starts with a simple principle: an editor
              should understand more than the open file, while making clear what
              it can see and what it proposes to change.
            </p>
            <p className="mt-4 max-w-[46ch] border-l-2 border-[#248653] pl-4 text-xs leading-6 text-[#68756c] sm:text-sm">
              These are design principles for a product in progress—not a
              representation of shipped functionality.
            </p>
          </div>

          <div className="space-y-3">
            {principles.map(({ number, title, body, icon: Icon }) => (
              <article
                key={number}
                className="bg-white grid gap-4 rounded-2xl border border-[#dce4dc] p-5 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:p-7"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span className="font-mono text-xs tracking-[0.14em] text-[#698171]">
                    {number}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 text-[#208651] sm:mt-5"
                    strokeWidth={1.6}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#1d3023] sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-sm leading-6 text-[#5d6b61] sm:text-base sm:leading-7">
                    {body}
                  </p>
                </div>
              </article>
            ))}
            <div className="pt-3">
              <CapturePlaceholder
                label="Review surface · future capture"
                caption="Second temporary slot · replace with an authentic product image"
                className="min-h-[260px] sm:min-h-[300px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="bg-[#fbfcf9]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-24">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#45805a] sm:text-xs">
              Cortex · Product vision
            </p>
            <h2
              id="closing-title"
              className="mt-4 max-w-[15ch] text-3xl font-medium leading-tight tracking-[-0.045em] text-[#172b1e] sm:text-5xl"
            >
              Better tools begin with better questions.
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-7 text-[#5d6b61] sm:text-base">
              Follow the existing Cortex pages for current product information.
              This page describes a direction being explored, not a launch
              announcement.
            </p>
          </div>
          <Link
            href="/about"
            className="text-white inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#173e2a] px-6 text-sm font-semibold transition-colors hover:bg-[#205438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#218b5b] focus-visible:ring-offset-2"
          >
            Learn about Cortex
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
