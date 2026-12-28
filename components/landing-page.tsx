import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import CortexCliCard from "./cortex-cli-card";
import CortexEditorGallery from "./cortex-editor-gallery";

const ecosystemCards = [
  "TypeScript",
  "Python",
  "Rust",
  "Go",
  "Next.js",
  "Git Workflows",
  "Local & Cloud",
  "Open Source",
];

const frontierCards = [
  {
    title: "Multi-model routing",
    description:
      "Choose fast inline completions, balanced coding models, or deeper reasoning models—or plug in your own API key anytime.",
    ctaLabel: "Explore pricing",
    ctaHref: "/pricing",
    preview: "router",
  },
  {
    title: "Explicit workspace context",
    description:
      "Every file, diff hunk, and symbol stays visible inside the editor so you always know what informs a suggestion.",
    ctaLabel: "Read the docs",
    ctaHref: "/docs",
    preview: "context",
  },
  {
    title: "Open source & inspectable",
    description:
      "Built in the open by Frankenstein-Labs on proven editor foundations. Audit permissions, fork workflows, and own your setup.",
    ctaLabel: "Browse source",
    ctaHref: "https://github.com/Frankenstein-Labs/Cortex-",
    external: true,
    preview: "opensource",
  },
];

const changelogEntries = [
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

const blogHighlights = [
  {
    date: "May 10, 2025",
    category: "Product",
    title: "Introducing Cortex Creator (Beta)",
    author: "Cortex Team",
    href: "/blog/introducing-pearai-creator",
  },
  {
    date: "Sep 26, 2024",
    category: "Open Source",
    title: "Why Open Source Matters for AI Code Editors",
    author: "Cortex Team",
    href: "/blog/why-open-source",
  },
  {
    date: "Sep 1, 2024",
    category: "Engineering",
    title: "How We Designed Our Servers at Cortex",
    author: "Nang",
    href: "/blog/how-we-designed-our-servers-end-to-end-for-pearai",
  },
  {
    date: "Aug 31, 2024",
    category: "Guide",
    title: "Setting Up Auto-Complete On Cortex",
    author: "Nang",
    href: "/blog/setting-up-auto-complete-on-pearai",
  },
];

export default function LandingPage() {
  return (
    <div id="cortex-home" className="cx-home">
      {/* Main Hero (exact cursor.com editorial rhythm) */}
      <section
        id="top"
        aria-labelledby="cx-hero-title"
        className="cx-container cx-hero"
      >
        <div className="cx-hero__header">
          <h1 id="cx-hero-title" className="cx-hero__title">
            Cortex is your open-source AI code editor for building real
            software.
          </h1>
          <div className="cx-hero__actions">
            <Link className="cx-pill cx-pill--primary" href="/pricing">
              Download Cortex <ArrowDown aria-hidden="true" />
            </Link>
            <a
              className="cx-pill cx-pill--secondary"
              href="https://github.com/Frankenstein-Labs/Cortex-"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Painterly canvas backdrop + Real VS Code hero window (zero VS Code logo) */}
        <div className="cx-stage cx-stage--hero">
          <img
            src="/images/backdrops/backdrop-mountain.webp"
            alt=""
            aria-hidden="true"
            className="cx-stage__backdrop"
          />
          <div className="cx-stage__content cx-stage__content--hero">
            <div className="cx-window cx-window--hero">
              <img
                src="/images/vscode/vscode-workspace.webp"
                alt="Real code editor workspace showing Explorer tree, tabs, breadcrumbs, and planner.ts with no VS Code logo."
                className="cx-window__img cx-img-light"
              />
              <img
                src="/images/vscode/vscode-workspace-dark.webp"
                alt="Real dark code editor workspace showing Explorer tree, tabs, breadcrumbs, and planner.ts with no VS Code logo."
                className="cx-window__img cx-img-dark"
              />
            </div>

            {/* Subtle floating CLI / Agent summary card echoing cursor.com */}
            <aside
              className="cx-float-card"
              aria-label="Cortex plan review summary"
            >
              <div className="cx-float-card__bar">
                <span className="cx-float-card__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="cx-float-card__title">Cortex Agent</span>
                <span className="cx-float-card__spacer" aria-hidden="true" />
              </div>
              <div className="cx-float-card__body">
                <p className="cx-float-card__lead">
                  Plan ready for <code>src/diff/review.ts</code>
                </p>
                <ol className="cx-float-card__list">
                  <li>
                    Add <code>riskLevel</code> threshold to review summary
                  </li>
                  <li>
                    Format compact badge with additions and deletions count
                  </li>
                  <li>
                    Verify clean TypeScript diff before committing to{" "}
                    <code>main</code>
                  </li>
                </ol>
                <div className="cx-float-card__input">
                  <span>→ Add a follow-up...</span>
                  <span className="cx-float-card__meta">+14 -2</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 8-Column Strip (mirrors cursor.com trusted teams card row) */}
      <section
        className="cx-container cx-section--tight"
        aria-label="Supported workflows and languages"
      >
        <p className="cx-strip-label">
          Built on familiar editor ergonomics for everyday software engineering
        </p>
        <div className="cx-logo-grid">
          {ecosystemCards.map((item) => (
            <div key={item} className="cx-logo-card">
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Stack — 4 Large Alternating Cards (exact cursor.com 24-col rhythm) */}
      <section
        id="features"
        className="cx-container cx-section cx-feature-stack"
        aria-label="Core editor features"
      >
        {/* Card 1: Text left, Real VS Code split view right */}
        <article className="cx-card cx-card--large cx-feature-card">
          <div className="cx-feature-card__copy">
            <h2>Focused multi-file editing</h2>
            <p>
              Keep backend routing logic and frontend components side by side in
              a calm, distraction-free workspace. Spend less time hunting across
              tabs and more time shipping clear code.
            </p>
            <Link className="cx-accent-link" href="/docs">
              Read the documentation <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="cx-feature-card__visual">
            <img
              src="/images/backdrops/backdrop-mountain.webp"
              alt=""
              aria-hidden="true"
              className="cx-feature-card__backdrop"
              loading="lazy"
            />
            <div className="cx-window cx-window--inset">
              <img
                src="/images/vscode/vscode-split.webp"
                alt="Real code editor displaying router.ts and workspace.tsx side by side in split panes with no VS Code logo."
                className="cx-window__img"
                loading="lazy"
              />
            </div>
          </div>
        </article>

        {/* Card 2: Real VS Code Git diff left, Text right */}
        <article className="cx-card cx-card--large cx-feature-card cx-feature-card--reverse">
          <div className="cx-feature-card__visual">
            <img
              src="/images/backdrops/backdrop-slate.webp"
              alt=""
              aria-hidden="true"
              className="cx-feature-card__backdrop"
              loading="lazy"
            />
            <div className="cx-window cx-window--inset">
              <img
                src="/images/vscode/vscode-diff.webp"
                alt="Real side-by-side Git diff editor highlighting review.ts additions and deletions with no VS Code logo."
                className="cx-window__img cx-img-light"
                loading="lazy"
              />
              <img
                src="/images/vscode/vscode-diff-dark.webp"
                alt="Real dark side-by-side Git diff editor highlighting review.ts additions and deletions with no VS Code logo."
                className="cx-window__img cx-img-dark"
                loading="lazy"
              />
            </div>
          </div>
          <div className="cx-feature-card__copy">
            <h2>Every change stays reviewable</h2>
            <p>
              Inspect side-by-side Git diffs before anything lands on your
              branch. Clear additions, deletions, and source-control markers
              keep human review fast and trustworthy.
            </p>
            <Link className="cx-accent-link" href="/about">
              Learn about our workflow <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Card 3: Text + CLI copy box left, Real VS Code terminal right */}
        <article className="cx-card cx-card--large cx-feature-card">
          <div className="cx-feature-card__copy">
            <h2>In your terminal, at every step</h2>
            <p>
              Run Git status checks, diff stats, and test suites directly inside
              the integrated terminal without breaking focus from the code
              you&apos;re editing.
            </p>
            <CortexCliCard command="git clone https://github.com/Frankenstein-Labs/Cortex-.git" />
          </div>
          <div className="cx-feature-card__visual">
            <img
              src="/images/backdrops/backdrop-coast.webp"
              alt=""
              aria-hidden="true"
              className="cx-feature-card__backdrop"
              loading="lazy"
            />
            <div className="cx-window cx-window--inset">
              <img
                src="/images/vscode/vscode-terminal.webp"
                alt="Real code editor with workspace.tsx above an integrated terminal showing git status and passing tests, with no VS Code logo."
                className="cx-window__img"
                loading="lazy"
              />
            </div>
          </div>
        </article>

        {/* Card 4: Real VS Code search left, Text right */}
        <article className="cx-card cx-card--large cx-feature-card cx-feature-card--reverse">
          <div className="cx-feature-card__visual">
            <img
              src="/images/backdrops/backdrop-clouds.webp"
              alt=""
              aria-hidden="true"
              className="cx-feature-card__backdrop"
              loading="lazy"
            />
            <div className="cx-window cx-window--inset">
              <img
                src="/images/vscode/vscode-search.webp"
                alt="Real code editor showing instant global workspace search results for DiffHunk alongside review.ts, with no VS Code logo."
                className="cx-window__img"
                loading="lazy"
              />
            </div>
          </div>
          <div className="cx-feature-card__copy">
            <h2>Navigate real codebases fast</h2>
            <p>
              Search symbols, inspect references, and trigger Git commands from
              the keyboard—everything responds immediately so large repositories
              feel light and predictable.
            </p>
            <a className="cx-accent-link" href="#gallery">
              Explore all editor views <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </article>
      </section>

      {/* Interactive Real VS Code Gallery */}
      <section
        id="gallery"
        className="cx-container cx-section"
        aria-labelledby="cx-gallery-heading"
      >
        <div className="cx-section-head">
          <h2 id="cx-gallery-heading">Inside the workspace.</h2>
          <p className="cx-section-sub">
            Switch between six live captures of the real code editor
            interface—configured without VS Code branding. Click any frame to
            inspect it at full size.
          </p>
        </div>
        <CortexEditorGallery />
      </section>

      {/* 3-Column Feature Cards (mirrors cursor.com "Stay on the frontier") */}
      <section
        id="principles"
        className="cx-container cx-section"
        aria-labelledby="cx-frontier-heading"
      >
        <h2 id="cx-frontier-heading" className="cx-heading-md">
          Stay in control of your stack
        </h2>
        <div className="cx-frontier-grid">
          {frontierCards.map((card) => (
            <article key={card.title} className="cx-card cx-frontier-card">
              <div className="cx-frontier-card__copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                {card.external ? (
                  <a
                    className="cx-accent-link"
                    href={card.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {card.ctaLabel} <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  <Link className="cx-accent-link" href={card.ctaHref}>
                    {card.ctaLabel} <ArrowRight aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="cx-frontier-card__media">
                {card.preview === "router" && (
                  <div className="cx-mini-picker" aria-hidden="true">
                    <div className="cx-mini-picker__prompt">
                      Ask Cortex to review or plan a change
                    </div>
                    <ul className="cx-mini-picker__list">
                      <li>
                        <span>Auto</span>
                        <small>Suggested</small>
                      </li>
                      <li className="is-selected">
                        <span>cortex-coder-pro</span>
                        <small>Balanced</small>
                      </li>
                      <li>
                        <span>cortex-architect-r1</span>
                        <small>Reasoning</small>
                      </li>
                      <li>
                        <span>qwen2.5-coder:14b</span>
                        <small>Local</small>
                      </li>
                    </ul>
                  </div>
                )}

                {card.preview === "context" && (
                  <div className="cx-mini-picker" aria-hidden="true">
                    <div className="cx-mini-picker__prompt">
                      Attached workspace context
                    </div>
                    <ul className="cx-mini-picker__list">
                      <li className="is-selected">
                        <span>src/diff/review.ts</span>
                        <small className="cx-diff-add">+14 -2</small>
                      </li>
                      <li>
                        <span>src/agent/planner.ts</span>
                        <small className="cx-diff-mod">M</small>
                      </li>
                      <li>
                        <span>src/agent/router.ts</span>
                        <small>Ref</small>
                      </li>
                      <li>
                        <span>tsconfig.json</span>
                        <small>Cfg</small>
                      </li>
                    </ul>
                  </div>
                )}

                {card.preview === "opensource" && (
                  <div className="cx-mini-shot">
                    <img
                      src="/images/vscode/vscode-command.webp"
                      alt="Command Palette filtered to Git commands inside the editor, with no VS Code logo."
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Changelog Row (exact cursor.com 4-column card row) */}
      <section
        id="changelog"
        className="cx-container cx-section"
        aria-labelledby="cx-changelog-heading"
      >
        <h2 id="cx-changelog-heading" className="cx-heading-md">
          Changelog
        </h2>
        <div className="cx-changelog-grid">
          {changelogEntries.map((entry) => (
            <Link
              key={entry.version}
              href="/changelog"
              className="cx-card cx-changelog-card"
            >
              <div className="cx-changelog-card__meta">
                <span>{entry.date}</span>
                <span>{entry.version}</span>
              </div>
              <p className="cx-changelog-card__title">{entry.title}</p>
            </Link>
          ))}
        </div>
        <Link className="cx-accent-link cx-section-link" href="/changelog">
          See what&apos;s new in Cortex <ArrowRight aria-hidden="true" />
        </Link>
      </section>

      {/* Open Source Team Card (mirrors cursor.com Applied Research card) */}
      <section
        className="cx-container cx-section"
        aria-labelledby="cx-oss-heading"
      >
        <article className="cx-card cx-card--large cx-feature-card">
          <div className="cx-feature-card__copy">
            <h2 id="cx-oss-heading">
              Cortex is an open-source project built by Frankenstein-Labs.
            </h2>
            <p>
              Contribute features, audit the codebase, or customize every
              shortcut and theme to fit how your team writes software.
            </p>
            <Link
              className="cx-accent-link"
              href="/programs/oss-contributor-benefit"
            >
              Join contributors <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="cx-feature-card__visual">
            <img
              src="/images/backdrops/backdrop-slate.webp"
              alt=""
              aria-hidden="true"
              className="cx-feature-card__backdrop"
              loading="lazy"
            />
            <div className="cx-window cx-window--inset">
              <img
                src="/images/vscode/vscode-workspace.webp"
                alt="Clean code editor workspace open on Cortex source files, with no VS Code logo."
                className="cx-window__img cx-img-light"
                loading="lazy"
              />
              <img
                src="/images/vscode/vscode-workspace-dark.webp"
                alt="Clean dark code editor workspace open on Cortex source files, with no VS Code logo."
                className="cx-window__img cx-img-dark"
                loading="lazy"
              />
            </div>
          </div>
        </article>
      </section>

      {/* Recent Highlights (exact cursor.com 4-column blog row) */}
      <section
        id="highlights"
        className="cx-container cx-section"
        aria-labelledby="cx-highlights-heading"
      >
        <h2 id="cx-highlights-heading" className="cx-heading-md">
          Recent highlights
        </h2>
        <div className="cx-changelog-grid">
          {blogHighlights.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="cx-card cx-blog-card"
            >
              <div>
                <p className="cx-blog-card__meta">
                  {post.date} · {post.category}
                </p>
                <p className="cx-blog-card__title">{post.title}</p>
              </div>
              <p className="cx-blog-card__author">{post.author}</p>
            </Link>
          ))}
        </div>
        <Link className="cx-accent-link cx-section-link" href="/blog">
          View all blog posts <ArrowRight aria-hidden="true" />
        </Link>
      </section>

      {/* Final Centered 72px CTA ("Try Cortex now.") */}
      <section
        className="cx-container cx-final-cta"
        aria-labelledby="cx-final-heading"
      >
        <h2 id="cx-final-heading">Try Cortex now.</h2>
        <Link className="cx-pill cx-pill--primary cx-pill--lg" href="/pricing">
          Download Cortex <ArrowDown aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
