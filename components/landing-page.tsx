import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  FileCheck2,
  FolderGit2,
  KeyRound,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import CortexDemoVideo from "./cortex-demo-video";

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
    description: "Review the proposed approach before any code is changed.",
    icon: FileCheck2,
    gate: "Human approval",
  },
  {
    number: "03",
    title: "Modify",
    description: "Keep each focused change connected to the original intent.",
    icon: FolderGit2,
  },
  {
    number: "04",
    title: "Verify",
    description: "Check the result against the task and the expected behavior.",
    icon: Check,
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "Review what changed, then decide whether it is ready to ship.",
    icon: ArrowUpRight,
    gate: "Your decision",
  },
];

const principles = [
  {
    number: "01",
    title: "Context is named",
    body: "See which project material informs a proposed change, rather than hiding where the context came from.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Access stays in view",
    body: "Make permissions deliberate, visible choices that can be narrowed or revoked.",
    icon: KeyRound,
  },
  {
    number: "03",
    title: "Changes are reviewable",
    body: "Keep the diff readable and reserve consequential actions for a clear human decision.",
    icon: ShieldCheck,
  },
];

function VideoCard({
  src,
  description,
  label,
  caption,
  priority = false,
  sourceHref,
}: {
  src: string;
  description: string;
  label: string;
  caption: string;
  priority?: boolean;
  sourceHref?: string;
}) {
  return (
    <figure className="cortex-shot">
      <div className="cortex-shot__video-frame">
        <CortexDemoVideo
          src={src}
          type={src.endsWith(".webm") ? "video/webm" : "video/mp4"}
          ariaLabel={description}
          preload={priority ? "auto" : "metadata"}
        />
      </div>
      <figcaption className="cortex-shot__caption">
        <span className="cortex-shot__label">{label}</span>
        {sourceHref ? (
          <a href={sourceHref} target="_blank" rel="noopener noreferrer">
            {caption} <ArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <span>{caption}</span>
        )}
      </figcaption>
    </figure>
  );
}

export default function LandingPage() {
  return (
    <div id="cortex-home" className="cortex-home">
      <section
        id="top"
        aria-labelledby="cortex-hero-title"
        className="cortex-hero cortex-shell"
      >
        <div className="cortex-hero__copy">
          <p className="cortex-eyebrow">
            <span className="cortex-eyebrow__dot" aria-hidden="true" /> Cortex
            by Frankenstein-Labs <span>·</span> Open source
          </p>
          <h1 id="cortex-hero-title">
            An editor for the work <em>behind the code.</em>
          </h1>
          <p className="cortex-hero__description">
            Cortex brings AI-assisted coding into a more thoughtful
            workspace—keeping the task, the code and your decisions connected
            from the first question to the final review.
          </p>
          <div className="cortex-actions">
            <Link
              className="cortex-button cortex-button--primary"
              href="/pricing"
            >
              Explore Cortex <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className="cortex-button cortex-button--quiet" href="/about">
              About the project <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <p className="cortex-hero__note">
            Product vision in progress. Concepts shown here are not a list of
            currently available features.
          </p>
        </div>
        <div className="cortex-hero__visual">
          <div className="cortex-hero__glow" aria-hidden="true" />
          <VideoCard
            src="/videos/pearai-inline-edit.webm"
            description="PearAI demo showing a selected code block edited by AI and reviewed as a diff."
            label="PearAI · inline edit"
            caption="View demo source"
            sourceHref="https://github.com/trypear/pearai-submodule/blob/main/docs/static/videos/cmd%2Bi-documentation.webm"
            priority
          />
          <div className="cortex-hero__visual-meta">
            <span>Code · Context · Review</span>
            <span>01 / 03</span>
          </div>
        </div>
      </section>

      <section className="cortex-ribbon" aria-label="Cortex principles">
        <div className="cortex-shell cortex-ribbon__inner">
          <span>One connected workspace</span>
          <span aria-hidden="true">/</span>
          <span>Human-led decisions</span>
          <span aria-hidden="true">/</span>
          <span>Reviewable changes</span>
          <span aria-hidden="true">/</span>
          <span>Open-source roots</span>
        </div>
      </section>

      <section
        id="workflow"
        aria-labelledby="workflow-title"
        className="cortex-workflow"
      >
        <div className="cortex-shell cortex-section">
          <div className="cortex-section-heading">
            <div>
              <p className="cortex-kicker">A proposed working loop</p>
              <h2 id="workflow-title">From intent to a reviewed change.</h2>
            </div>
            <p>
              A product direction for keeping each action tied to its goal—and
              keeping the developer in control at every decision point.
            </p>
          </div>
          <ol className="cortex-workflow__grid">
            {workflow.map(
              ({ number, title, description, icon: Icon, gate }) => (
                <li className="cortex-step" key={number}>
                  <div className="cortex-step__top">
                    <span>{number}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  {gate && (
                    <span className="cortex-step__gate">
                      <LockKeyhole aria-hidden="true" /> {gate}
                    </span>
                  )}
                </li>
              ),
            )}
          </ol>
          <div className="cortex-note">
            <ShieldCheck aria-hidden="true" />
            <p>
              <strong>People remain in control.</strong> Cortex is being shaped
              around clear context, reviewable work and deliberate approvals.
            </p>
          </div>
        </div>
      </section>

      <section
        id="editor"
        aria-labelledby="editor-title"
        className="cortex-editor cortex-shell cortex-section"
      >
        <div className="cortex-section-heading cortex-section-heading--editor">
          <div>
            <p className="cortex-kicker">Open-source editor, in context</p>
            <h2 id="editor-title">See the work in motion.</h2>
          </div>
          <p>
            Short PearAI demonstrations show code explanation and saved
            context—two different ways an AI coding workspace can support a
            developer.
          </p>
        </div>
        <div className="cortex-editor__grid">
          <VideoCard
            src="/videos/pearai-code-chat.webm"
            description="PearAI demo showing code selected in the editor and explained in an AI chat panel."
            label="PearAI · code chat"
            caption="View demo source"
            sourceHref="https://github.com/trypear/pearai-submodule/blob/main/docs/static/videos/cmd%2Bl-documentation.webm"
          />
          <VideoCard
            src="/videos/pearai-memory-demo.mp4"
            description="PearAI demo showing a short user note being saved and summarized as AI memory."
            label="PearAI · memory demo"
            caption="View demo source"
            sourceHref="https://github.com/trypear/pearai-submodule/blob/main/gui/public/assets/pearai-memory-welcome.mp4"
          />
        </div>
        <p className="cortex-editor__credit">
          PearAI is a separate project. These source videos are reference demos,
          not claims about features currently available in Cortex. The clips are
          unmodified and licensed under Apache 2.0; see the{" "}
          <a href="/videos/ATTRIBUTION.md">media attribution</a>.
        </p>
      </section>

      <section
        id="principles"
        aria-labelledby="principles-title"
        className="cortex-principles"
      >
        <div className="cortex-shell cortex-section">
          <div className="cortex-section-heading">
            <div>
              <p className="cortex-kicker">Built around thoughtful defaults</p>
              <h2 id="principles-title">Trust is part of the interface.</h2>
            </div>
            <p>
              An AI coding tool should make its context and actions legible, so
              developers can make informed choices.
            </p>
          </div>
          <div className="cortex-principles__grid">
            {principles.map(({ number, title, body, icon: Icon }) => (
              <article className="cortex-principle" key={number}>
                <div className="cortex-principle__top">
                  <span>{number}</span>
                  <Icon aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="cortex-close">
        <div className="cortex-shell cortex-close__inner">
          <div>
            <p className="cortex-kicker">Make what excites.</p>
            <h2 id="closing-title">
              Better tools begin with better questions.
            </h2>
            <p>
              Follow the existing Cortex pages for current product information.
              This page describes a direction being explored, not a launch
              announcement.
            </p>
          </div>
          <div className="cortex-actions">
            <Link
              className="cortex-button cortex-button--primary"
              href="/about"
            >
              Learn about Cortex <ArrowRight aria-hidden="true" />
            </Link>
            <a
              className="cortex-button cortex-button--quiet"
              href="https://github.com/Frankenstein-Labs/Cortex-"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <a className="cortex-skip-link" href="#top">
        <ArrowDownRight aria-hidden="true" /> Back to top
      </a>
    </div>
  );
}
