"use client";

import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";

export type EditorShot = {
  id: string;
  label: string;
  tag: string;
  title: string;
  description: string;
  src: string;
  darkSrc?: string;
  alt: string;
};

export const EDITOR_SHOTS: EditorShot[] = [
  {
    id: "workspace",
    label: "Workspace",
    tag: "Explorer + Editor",
    title: "Calm TypeScript workspace without clutter",
    description:
      "File tree, breadcrumbs, git status indicators, and crisp syntax highlighting tuned for long engineering sessions.",
    src: "/images/vscode/vscode-workspace.webp",
    darkSrc: "/images/vscode/vscode-workspace-dark.webp",
    alt: "Code editor workspace showing a TypeScript file explorer, tabs, breadcrumbs, and planner.ts with no VS Code logo.",
  },
  {
    id: "diff",
    label: "Diff Review",
    tag: "Side-by-side Git diff",
    title: "Every line changed, clear before you commit",
    description:
      "Inspect additions and deletions side by side with inline hunk markers, Source Control badges, and clean commit actions.",
    src: "/images/vscode/vscode-diff.webp",
    darkSrc: "/images/vscode/vscode-diff-dark.webp",
    alt: "Side-by-side Git diff editor comparing changes in review.ts with green additions and Source Control view, with no VS Code logo.",
  },
  {
    id: "split",
    label: "Split View",
    tag: "Multi-pane",
    title: "Keep backend and UI code side by side",
    description:
      "Compare model routing logic directly next to the React panel that renders it—zero tab-switching fatigue.",
    src: "/images/vscode/vscode-split.webp",
    alt: "Split-pane code editor displaying router.ts and workspace.tsx side by side with file explorer, with no VS Code logo.",
  },
  {
    id: "terminal",
    label: "Terminal",
    tag: "Integrated shell",
    title: "Git status and tests right beneath your file",
    description:
      "Run git diff stats, unit tests, and build checks without leaving the active editor window.",
    src: "/images/vscode/vscode-terminal.webp",
    alt: "Code editor with workspace.tsx open above an integrated terminal running git status, git diff, and tests, with no VS Code logo.",
  },
  {
    id: "search",
    label: "Search",
    tag: "Workspace index",
    title: "Jump across symbols and references instantly",
    description:
      "Filter matches across every file in the repository with highlighted inline previews and direct keyboard jumps.",
    src: "/images/vscode/vscode-search.webp",
    alt: "Code editor showing global workspace search results for DiffHunk beside review.ts, with no VS Code logo.",
  },
  {
    id: "command",
    label: "Command Palette",
    tag: "Keyboard-first",
    title: "Every Git and editor action at your fingertips",
    description:
      "Trigger commits, branch switches, refactors, and layout toggles without reaching for the mouse.",
    src: "/images/vscode/vscode-command.webp",
    alt: "Code editor displaying the keyboard Command Palette filtered to Git commands over planner.ts, with no VS Code logo.",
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
        aria-label="Cortex editor workspace views"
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
        <div className="cx-editor-frame">
          <button
            type="button"
            className="cx-editor-frame__zoom"
            onClick={() => setLightboxShot(activeShot)}
            aria-label={`Expand ${activeShot.label} screenshot`}
          >
            {activeShot.darkSrc ? (
              <>
                <img
                  key={`${activeShot.src}-light`}
                  src={activeShot.src}
                  alt={activeShot.alt}
                  className="cx-editor-frame__img cx-img-light cx-fade-in"
                />
                <img
                  key={`${activeShot.darkSrc}-dark`}
                  src={activeShot.darkSrc}
                  alt={activeShot.alt}
                  className="cx-editor-frame__img cx-img-dark cx-fade-in"
                />
              </>
            ) : (
              <img
                key={activeShot.src}
                src={activeShot.src}
                alt={activeShot.alt}
                className="cx-editor-frame__img cx-fade-in"
              />
            )}
            <span className="cx-editor-frame__hint" aria-hidden="true">
              <Maximize2 /> Inspect full size
            </span>
          </button>
        </div>

        <div className="cx-gallery__meta">
          <div>
            <p className="cx-gallery__title">{activeShot.title}</p>
            <p className="cx-gallery__desc">{activeShot.description}</p>
          </div>
          <div className="cx-gallery__count">
            <span>{activeShot.tag}</span>
            <span className="cx-mono">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(EDITOR_SHOTS.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <div className="cx-gallery__grid" aria-label="All editor views">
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
                {shot.darkSrc ? (
                  <>
                    <img
                      src={shot.src}
                      alt=""
                      loading="lazy"
                      className="cx-img-light"
                    />
                    <img
                      src={shot.darkSrc}
                      alt=""
                      loading="lazy"
                      className="cx-img-dark"
                    />
                  </>
                ) : (
                  <img src={shot.src} alt="" loading="lazy" />
                )}
              </div>
              <div className="cx-thumb__caption">
                <span>{shot.label}</span>
                <span className="cx-thumb__tag">{shot.tag}</span>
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
                <span> · {lightboxShot.tag}</span>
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
              className="cx-lightbox__img cx-img-light"
            />
            <img
              src={lightboxShot.darkSrc ?? lightboxShot.src}
              alt={lightboxShot.alt}
              className="cx-lightbox__img cx-img-dark"
            />
          </div>
        </div>
      )}
    </div>
  );
}
