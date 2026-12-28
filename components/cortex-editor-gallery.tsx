"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";

export type EditorShot = {
  id: string;
  label: string;
  editor: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  sourceLabel: string;
  sourceHref: string;
};

export const EDITOR_SHOTS: EditorShot[] = [
  {
    id: "ai-workspace",
    label: "AI Workspace",
    editor: "Zed reference",
    title: "Conversation beside the source",
    description:
      "Keep reasoning threads, checkpoints, and the active file side by side without losing sight of the diff.",
    src: "/images/editors/editor-ai-workspace.webp",
    alt: "Dark code editor showing an AI reasoning thread beside a Rust source file, with no VS Code logo.",
    sourceLabel: "Zed",
    sourceHref: "https://zed.dev",
  },
  {
    id: "split-code",
    label: "Split Editing",
    editor: "Lapce reference",
    title: "Two languages, one focus",
    description:
      "Inspect backend logic and frontend components side by side in a crisp, distraction-free split view.",
    src: "/images/editors/editor-split-code.webp",
    alt: "Dark Lapce code editor displaying Rust and JavaScript files in split panes with a clean file explorer and no VS Code logo.",
    sourceLabel: "Lapce",
    sourceHref: "https://github.com/lapce/lapce",
  },
  {
    id: "review-threads",
    label: "Inline Review",
    editor: "Zed reference",
    title: "Context attached to every line",
    description:
      "Surface linked discussions and commit history right where you read code instead of burying them in separate tabs.",
    src: "/images/editors/editor-review-threads.webp",
    alt: "Dark code editor showing inline review threads and commit history over Rust imports, with no VS Code logo.",
    sourceLabel: "Zed",
    sourceHref: "https://zed.dev/blog/agent-blame",
  },
  {
    id: "lsp-docs",
    label: "LSP & Docs",
    editor: "LazyVim reference",
    title: "Completion with instant documentation",
    description:
      "Stay in flow with fast symbol lookup, inline completion menus, and rich signature docs directly over your buffer.",
    src: "/images/editors/editor-lsp-docs.webp",
    alt: "Dark LazyVim Neovim code editor showing a file tree, tab bar, completion menu, and inline Lua documentation popup with no VS Code logo.",
    sourceLabel: "LazyVim",
    sourceHref: "https://www.lazyvim.org",
  },
  {
    id: "multipane",
    label: "Multi-pane",
    editor: "NvChad reference",
    title: "Structured panes for complex edits",
    description:
      "Navigate HTML, scripts, and styles simultaneously with clean status indicators and zero visual clutter.",
    src: "/images/editors/editor-multipane.webp",
    alt: "Dark NvChad Neovim editor displaying JavaScript, HTML, and CSS across three panes with a file sidebar and no VS Code logo.",
    sourceLabel: "NvChad",
    sourceHref: "https://github.com/NvChad/NvChad",
  },
  {
    id: "modal-docs",
    label: "Modal Editing",
    editor: "Helix reference",
    title: "Keyboard-first precision",
    description:
      "Combine structural selections with immediate inline reference material for rapid, deliberate refactoring.",
    src: "/images/editors/editor-modal-docs.webp",
    alt: "Dark Helix modal code editor displaying Rust code with an inline method documentation overlay and no VS Code logo.",
    sourceLabel: "Helix",
    sourceHref: "https://github.com/helix-editor/helix",
  },
];

export default function CortexEditorGallery() {
  const [activeId, setActiveId] = useState<string>(EDITOR_SHOTS[0].id);
  const [lightboxShot, setLightboxShot] = useState<EditorShot | null>(null);

  const activeShot =
    EDITOR_SHOTS.find((shot) => shot.id === activeId) ?? EDITOR_SHOTS[0];
  const activeIndex = EDITOR_SHOTS.findIndex(
    (shot) => shot.id === activeShot.id,
  );

  useEffect(() => {
    if (!lightboxShot) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxShot(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxShot]);

  return (
    <div className="cx-gallery">
      <div
        className="cx-gallery__tabs"
        role="tablist"
        aria-label="Code editor workspace views"
      >
        {EDITOR_SHOTS.map((shot) => {
          const isActive = shot.id === activeShot.id;
          return (
            <button
              key={shot.id}
              id={`cx-tab-${shot.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`cx-panel-${shot.id}`}
              className={
                isActive ? "cx-gallery__tab is-active" : "cx-gallery__tab"
              }
              onClick={() => setActiveId(shot.id)}
            >
              {shot.label}
            </button>
          );
        })}
      </div>

      <div
        id={`cx-panel-${activeShot.id}`}
        role="tabpanel"
        aria-labelledby={`cx-tab-${activeShot.id}`}
        className="cx-gallery__stage"
      >
        <div className="cx-frame cx-frame--gallery">
          <button
            type="button"
            className="cx-frame__zoom"
            onClick={() => setLightboxShot(activeShot)}
            aria-label={`Expand ${activeShot.label} screenshot`}
          >
            <img
              key={activeShot.src}
              src={activeShot.src}
              alt={activeShot.alt}
              className="cx-frame__img cx-frame__img--fade"
            />
            <span className="cx-frame__zoom-hint" aria-hidden="true">
              <Maximize2 /> Inspect
            </span>
          </button>
        </div>

        <div className="cx-gallery__meta">
          <div>
            <p className="cx-gallery__title">{activeShot.title}</p>
            <p className="cx-gallery__desc">{activeShot.description}</p>
          </div>
          <div className="cx-gallery__meta-right">
            <span className="cx-mono-tag">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(EDITOR_SHOTS.length).padStart(2, "0")}
            </span>
            <a
              href={activeShot.sourceHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cx-inline-link"
            >
              {activeShot.sourceLabel} <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="cx-gallery__grid" aria-label="Additional editor views">
        {EDITOR_SHOTS.map((shot) => {
          const isActive = shot.id === activeShot.id;
          return (
            <button
              key={shot.id}
              type="button"
              className={isActive ? "cx-thumb is-active" : "cx-thumb"}
              onClick={() => setActiveId(shot.id)}
            >
              <div className="cx-thumb__media">
                <img src={shot.src} alt="" loading="lazy" />
              </div>
              <div className="cx-thumb__caption">
                <span>{shot.label}</span>
                <span className="cx-thumb__source">{shot.editor}</span>
              </div>
            </button>
          );
        })}
      </div>

      {lightboxShot && (
        <div
          className="cx-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxShot.label} preview`}
          onClick={() => setLightboxShot(null)}
        >
          <div
            className="cx-lightbox__inner"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cx-lightbox__bar">
              <div>
                <strong>{lightboxShot.label}</strong>
                <span> · {lightboxShot.editor}</span>
              </div>
              <button
                type="button"
                className="cx-lightbox__close"
                onClick={() => setLightboxShot(null)}
                aria-label="Close preview"
              >
                <X />
              </button>
            </div>
            <img
              src={lightboxShot.src}
              alt={lightboxShot.alt}
              className="cx-lightbox__img"
            />
          </div>
        </div>
      )}
    </div>
  );
}
