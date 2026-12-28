import Link from "next/link";
import {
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
import CortexEditorGallery from "./cortex-editor-gallery";

const pillars = [
  "Open source by Frankenstein-Labs",
  "Context-aware edits",
  "Reviewable diffs",
  "Human-led approvals",
  "Built for real codebases",
];

const features = [
  {
    id: "feature-split",
    kicker: "Focused workspace",
    title: "Turn ideas into clean, reviewable code.",
    body: "Work across frontend, backend, and configuration files without tab fatigue. Cortex keeps relevant source code visible while changes stay small, legible, and easy to verify.",
    ctaLabel: "Read the documentation",
    ctaHref: "/docs",
    image: "/images/editors/editor-split-code.webp",
    imageAlt:
      "Dark Lapce code editor displaying Rust and JavaScript files side by side with a file explorer and no VS Code logo.",
    caption: "Split-pane editing · Reference: Lapce",
    reverse: false,
  },
  {
    id: "feature-context",
    kicker: "Grounded context",
    title: "Every change tied to the reasoning behind it.",
    body: "Stop guessing why a line exists. Attach discussions, commit history, and project notes directly to the code so both humans and AI assistants work from shared facts.",
    ctaLabel: "About Cortex",
    ctaHref: "/about",
    image: "/images/editors/editor-review-threads.webp",
    imageAlt:
      "Dark code editor showing inline review threads and commit history overlaid on Rust source code, with no VS Code logo.",
    caption: "Inline context & commit history · Reference: Zed",
    reverse: true,
  },
  {
    id: "feature-lsp",
    kicker: "Developer precision",
    title: "Speed without sacrificing control.",
    body: "Navigate symbols, inspect inline documentation, and catch issues before anything ships. Fast keyboard workflows and crisp language diagnostics stay front and center.",
    ctaLabel: "Explore pricing",
    ctaHref: "/pricing",
    image: "/images/editors/editor-lsp-docs.webp",
    imageAlt:
      "Dark LazyVim Neovim code editor showing a file tree, inline completion menu, and documentation overlay with no VS Code logo.",
    caption: "Symbol completion & inline docs · Reference: LazyVim",
    reverse: false,
  },
];

const workflow = [
  {
    number: "01",
    title: "Understand",
    description:
      "Map the task, the relevant files, and architectural constraints before writing a line.",
    icon: ScanSearch,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Inspect the proposed scope and approach before any edit touches the working tree.",
    icon: FileCheck2,
    gate: "Approval gate",
  },
  {
    number: "03",
    title: "Modify",
    description:
      "Apply focused, multi-file changes that stay anchored to the original intent.",
    icon: FolderGit2,
  },
  {
    number: "04",
    title: "Verify",
    description:
      "Check diagnostics, tests, and behavior directly against the goal you set.",
    icon: Check,
  },
  {
    number: "05",
    title: "Ship",
    description:
      "Review the final diff cleanly, then decide when it is ready to merge.",
    icon: ArrowUpRight,
    gate: "Your call",
  },
];

const principles = [
  {
    number: "01",
    title: "Context stays visible",
    body: "Know which files, notes, and symbols informed a suggestion—never buried behind opaque prompting.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Access stays explicit",
    body: "Treat permissions and model routing as clear, configurable choices you can inspect, narrow, or revoke.",
    icon: KeyRound,
  },
  {
    number: "03",
    title: "Diffs stay reviewable",
    body: "Favor concise, understandable changes over sprawling rewrites so code review remains fast and trustworthy.",
    icon: ShieldCheck,
  },
];

const changelogHighlights = [
  {
    date: "Apr 3, 2025",
    version: "v1.8.6",
    title: "Settings page, Roo Code 3.10.2 & new Cortex themes",
  },
  {
    date: "Feb 12, 2025",
    version: "v1.8.0",
    title: "Introducing Cortex Coding Agent with environment access",
  },
  {
    date: "Jan 27, 2025",
    version: "v1.7.1",
    title: "Improved model selection UI and Add Docs reliability fixes",
  },
  {
    date: "Jan 22, 2025",
    version: "v1.7.0",
    title: "Overlay workflow and extension interface overhaul",
  },
];

export default function LandingPage() {
  return (
    <div id="cortex-home" className="cx-home">
      {/* Hero */}
      <section
        id="top"
        aria-labelledby="cx-hero-title"
        className="cx-hero cx-shell"
      >
        <div className="cx-hero__copy">
          <h1 id="cx-hero-title">
            Built for engineers who care about the code.
          </h1>
          <p className="cx-hero__subtitle">
            Cortex is the open-source AI code editor by
            Frankenstein-Labs—keeping your task, codebase context, and
            reviewable diffs together in one calm workspace.
          </p>
          <div className="cx-actions">
            <Link className="cx-btn cx-btn--primary" href="/pricing">
              Get started
            </Link>
            <a
              className="cx-btn cx-btn--secondary"
              href="https://github.com/Frankenstein-Labs/Cortex-"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="cx-hero__stage">
          <div className="cx-hero__glow" aria-hidden="true" />
          <div className="cx-frame cx-frame--hero">
            <img
              src="/images/editors/editor-ai-workspace.webp"
              alt="Dark code editor showing an AI conversation thread alongside a Rust source file, with no VS Code logo."
              className="cx-frame__img"
            />
          </div>
          <figcaption className="cx-frame__caption">
            <span>AI workspace &amp; source view · Reference: Zed</span>
            <a href="/images/editors/ATTRIBUTION.md">
              Media attribution <ArrowUpRight aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </section>

      {/* Capabilities Strip */}
      <section className="cx-strip" aria-label="Core capabilities">
        <div className="cx-shell cx-strip__inner">
          {pillars.map((item) => (
            <span key={item} className="cx-strip__item">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Alternating Feature Showcases */}
      <section
        id="features"
        aria-label="Product capabilities"
        className="cx-features cx-shell"
      >
        {features.map((feature) => (
          <article
            key={feature.id}
            id={feature.id}
            className={
              feature.reverse ? "cx-feature cx-feature--reverse" : "cx-feature"
            }
          >
            <div className="cx-feature__copy">
              <p className="cx-kicker">{feature.kicker}</p>
              <h2>{feature.title}</h2>
              <p className="cx-feature__body">{feature.body}</p>
              <Link className="cx-link-arrow" href={feature.ctaHref}>
                {feature.ctaLabel} <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <figure className="cx-feature__media">
              <div className="cx-frame">
                <img
                  src={feature.image}
                  alt={feature.imageAlt}
                  className="cx-frame__img"
                  loading="lazy"
                />
              </div>
              <figcaption className="cx-frame__caption">
                <span>{feature.caption}</span>
              </figcaption>
            </figure>
          </article>
        ))}
      </section>

      {/* Interactive Editor Gallery */}
      <section
        id="gallery"
        aria-labelledby="cx-gallery-title"
        className="cx-section-band"
      >
        <div className="cx-shell cx-section">
          <div className="cx-section-head">
            <div>
              <p className="cx-kicker">Workspace gallery</p>
              <h2 id="cx-gallery-title">
                Modern editor interfaces, zero bloat.
              </h2>
            </div>
            <p>
              Explore six clean, independent code editor views—sourced from
              open-source communities without VS Code branding. Select any view
              to inspect in detail.
            </p>
          </div>
          <CortexEditorGallery />
        </div>
      </section>

      {/* Workflow */}
      <section
        id="workflow"
        aria-labelledby="cx-workflow-title"
        className="cx-shell cx-section"
      >
        <div className="cx-section-head">
          <div>
            <p className="cx-kicker">How work moves</p>
            <h2 id="cx-workflow-title">From intent to a reviewed change.</h2>
          </div>
          <p>
            A disciplined five-step loop keeps every AI-assisted action tied to
            your goal and reserves consequential decisions for a human.
          </p>
        </div>

        <ol className="cx-workflow">
          {workflow.map(({ number, title, description, icon: Icon, gate }) => (
            <li key={number} className="cx-step">
              <div className="cx-step__head">
                <span className="cx-mono-tag">{number}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              {gate && (
                <span className="cx-step__gate">
                  <LockKeyhole aria-hidden="true" /> {gate}
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Trust & Principles */}
      <section
        id="principles"
        aria-labelledby="cx-principles-title"
        className="cx-section-band"
      >
        <div className="cx-shell cx-section">
          <div className="cx-section-head">
            <div>
              <p className="cx-kicker">Design principles</p>
              <h2 id="cx-principles-title">Trust is part of the interface.</h2>
            </div>
            <p>
              Software teams adopt AI tools that stay transparent, predictable,
              and easy to audit during real code review.
            </p>
          </div>

          <div className="cx-principles">
            {principles.map(({ number, title, body, icon: Icon }) => (
              <article key={number} className="cx-principle">
                <div className="cx-principle__head">
                  <span className="cx-mono-tag">{number}</span>
                  <Icon aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Changelog Strip */}
      <section
        id="changelog"
        aria-labelledby="cx-changelog-title"
        className="cx-shell cx-section"
      >
        <div className="cx-section-head cx-section-head--compact">
          <h2 id="cx-changelog-title">Changelog</h2>
          <Link className="cx-link-arrow" href="/changelog">
            See what&apos;s new <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="cx-changelog">
          {changelogHighlights.map((entry) => (
            <Link
              key={entry.version}
              href="/changelog"
              className="cx-changelog__card"
            >
              <div className="cx-changelog__meta">
                <span>{entry.date}</span>
                <span className="cx-changelog__version">{entry.version}</span>
              </div>
              <p className="cx-changelog__title">{entry.title}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="cx-close-title" className="cx-close">
        <div className="cx-shell cx-close__inner">
          <h2 id="cx-close-title">Try Cortex now.</h2>
          <p className="cx-close__subtitle">
            Start building with an open-source workspace designed around clarity
            and reviewable software engineering.
          </p>
          <div className="cx-actions cx-actions--center">
            <Link className="cx-btn cx-btn--primary" href="/pricing">
              Download Cortex
            </Link>
            <Link className="cx-btn cx-btn--secondary" href="/docs">
              Read the docs <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <p className="cx-credit">
            Reference editor screenshots belong to their respective open-source
            projects (Zed, Lapce, LazyVim, NvChad, Helix) and contain no VS Code
            logos. See{" "}
            <a href="/images/editors/ATTRIBUTION.md">media attribution</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
