'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@/i18n/navigation';

export interface RenderedSlideItem {
  page: number;
  slug: string;
  unitSlug: string;
  unitTitle: string;
  lessonHref: string | null;
  lessonTitle: string | null;
  title: string;
  subtitle: string;
  titleNode: ReactNode;
  subtitleNode: ReactNode;
  bodyNode: ReactNode;
  keyBoxNode: ReactNode;
  notesNode: ReactNode;
}

export interface SlideViewerLabels {
  slideOf: string;
  previous: string;
  next: string;
  deckMode: string;
  allSlidesMode: string;
  printDeck: string;
  showNotes: string;
  hideNotes: string;
  fullscreen: string;
  exitFullscreen: string;
  jumpToSlide: string;
  allUnits: string;
  keyRuleHeading: string;
  studyNotesHeading: string;
  pairedLesson: string;
  keyboardHint: string;
}

export function SlideDeckViewer({
  slides,
  units,
  courseTitle,
  labels,
}: {
  slides: RenderedSlideItem[];
  units: Array<{ slug: string; title: string; firstPage: number; count: number }>;
  courseTitle: string;
  labels: SlideViewerLabels;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'deck' | 'all'>('deck');
  const [showNotes, setShowNotes] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const total = slides.length;
  const current = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;
      const m = /^slide-(\d+)$/.exec(hash);
      if (m) {
        const page = Number(m[1]);
        if (page >= 1 && page <= total) setActiveIndex(page - 1);
        return;
      }
      const bySlug = slides.findIndex((s) => s.slug === hash);
      if (bySlug >= 0) setActiveIndex(bySlug);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [slides, total]);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      setActiveIndex(clamped);
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', `#slide-${clamped + 1}`);
      }
    },
    [total],
  );

  useEffect(() => {
    if (viewMode !== 'deck') return;
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(activeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goTo, viewMode]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await containerRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy; gracefully ignore.
    }
  };

  const formatSlideOf = (page: number) =>
    labels.slideOf.replace('{page}', String(page)).replace('{total}', String(total));

  return (
    <div ref={containerRef} className={isFullscreen ? 'min-h-screen overflow-y-auto bg-canvas p-4 sm:p-8' : ''}>
      {/* Controls toolbar (hidden when printing PDF) */}
      <div className="mb-6 rounded-card border border-line bg-surface p-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-md border border-line bg-canvas p-0.5" role="group">
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className={`rounded px-3 py-1.5 text-sm font-semibold transition-colors ${
                viewMode === 'deck' ? 'bg-accent text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {labels.deckMode}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`rounded px-3 py-1.5 text-sm font-semibold transition-colors ${
                viewMode === 'all' ? 'bg-accent text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {labels.allSlidesMode.replace('{total}', String(total))}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              className="rounded-md border border-line px-3 py-1.5 text-sm font-medium text-ink hover:border-line-strong"
            >
              {showNotes ? labels.hideNotes : labels.showNotes}
            </button>
            {viewMode === 'deck' ? (
              <button
                type="button"
                onClick={toggleFullscreen}
                className="rounded-md border border-line px-3 py-1.5 text-sm font-medium text-ink hover:border-line-strong"
              >
                {isFullscreen ? labels.exitFullscreen : labels.fullscreen}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-md border border-accent bg-accent-soft px-3 py-1.5 text-sm font-semibold text-accent-ink hover:opacity-90"
            >
              {labels.printDeck.replace('{total}', String(total))}
            </button>
          </div>
        </div>

        {/* Unit jump pills */}
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
          {units.map((u) => {
            const isActiveUnit = viewMode === 'deck' && current?.unitSlug === u.slug;
            return (
              <button
                key={u.slug}
                type="button"
                onClick={() => {
                  if (viewMode === 'deck') {
                    goTo(u.firstPage - 1);
                  } else {
                    document.getElementById(`slide-${u.firstPage}`)?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  isActiveUnit
                    ? 'border-accent bg-accent-soft text-accent-ink'
                    : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {u.title} ({u.firstPage}–{u.firstPage + u.count - 1})
              </button>
            );
          })}
        </div>

        {viewMode === 'deck' && current ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="rounded-md border border-line px-3 py-1.5 text-sm font-semibold disabled:opacity-40 hover:border-line-strong"
              >
                ← {labels.previous}
              </button>
              <span className="px-2 text-sm font-semibold tabular-nums text-ink">
                {formatSlideOf(current.page)}
              </span>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                disabled={activeIndex >= total - 1}
                className="rounded-md border border-line px-3 py-1.5 text-sm font-semibold disabled:opacity-40 hover:border-line-strong"
              >
                {labels.next} →
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="slide-jump-select" className="sr-only">
                {labels.jumpToSlide}
              </label>
              <select
                id="slide-jump-select"
                value={activeIndex}
                onChange={(e) => goTo(Number(e.target.value))}
                className="max-w-xs rounded-md border border-line bg-canvas px-2.5 py-1.5 text-sm text-ink"
              >
                {slides.map((s, idx) => (
                  <option key={s.page} value={idx}>
                    {s.page}. {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        {viewMode === 'deck' ? (
          <div className="mt-3">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
              <div
                className="h-full bg-accent transition-all duration-200"
                style={{ width: `${((activeIndex + 1) / Math.max(1, total)) * 100}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-ink-subtle">{labels.keyboardHint}</p>
          </div>
        ) : null}
      </div>

      {/* All slides stay in static HTML for search indexing and 70-page PDF printing */}
      <div className={viewMode === 'all' ? 'space-y-8' : ''}>
        {slides.map((slide, index) => {
          const isVisible = viewMode === 'all' || index === activeIndex;
          return (
            <article
              key={slide.page}
              id={`slide-${slide.page}`}
              aria-label={`${courseTitle} — ${formatSlideOf(slide.page)}`}
              className={`${isVisible ? 'block' : 'hidden print:block'} scroll-mt-24 rounded-card border border-line bg-surface shadow-sm print:mb-0 print:break-after-page print:border-line print:shadow-none`}
            >
              {/* Slide top bar */}
              <header className="border-b border-line bg-canvas px-5 py-4 sm:px-8 sm:py-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  <span>{slide.unitTitle}</span>
                  <span className="rounded bg-accent-soft px-2.5 py-0.5 font-sans text-accent-ink tabular-nums">
                    {formatSlideOf(slide.page)}
                  </span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">{slide.titleNode}</h2>
                <p className="mt-1.5 text-base text-ink-muted">{slide.subtitleNode}</p>
              </header>

              {/* Main slide canvas */}
              <div className="px-5 py-6 sm:px-8 sm:py-7">
                <div className="prose-academic max-w-none font-serif">{slide.bodyNode}</div>

                {/* Highlighted Key Formula / Exam Trap callout */}
                <div className="mt-6 rounded-card border-s-4 border-accent bg-accent-soft p-4 sm:p-5">
                  <p className="eyebrow text-accent-ink">{labels.keyRuleHeading}</p>
                  <div className="prose-academic mt-1.5 max-w-none font-serif">{slide.keyBoxNode}</div>
                </div>
              </div>

              {/* Study / Speaker notes & paired interactive lesson link */}
              {(showNotes || slide.lessonHref) && (
                <footer className="border-t border-line bg-canvas px-5 py-4 sm:px-8">
                  {showNotes ? (
                    <div className="mb-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                        {labels.studyNotesHeading}
                      </p>
                      <div className="prose-academic mt-1 max-w-none text-sm text-ink-muted">{slide.notesNode}</div>
                    </div>
                  ) : null}
                  {slide.lessonHref && slide.lessonTitle ? (
                    <p className="text-sm print:hidden">
                      <span className="text-ink-subtle">{labels.pairedLesson}: </span>
                      <Link href={slide.lessonHref} className="font-semibold">
                        {slide.lessonTitle} →
                      </Link>
                    </p>
                  ) : null}
                </footer>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom prev/next bar in deck mode */}
      {viewMode === 'deck' && current ? (
        <div className="mt-6 flex items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="rounded-md border border-line bg-surface px-4 py-2 text-sm font-semibold disabled:opacity-40 hover:border-line-strong"
          >
            ← {labels.previous}
          </button>
          <span className="text-sm tabular-nums text-ink-subtle">{formatSlideOf(current.page)}</span>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex >= total - 1}
            className="rounded-md border border-line bg-surface px-4 py-2 text-sm font-semibold disabled:opacity-40 hover:border-line-strong"
          >
            {labels.next} →
          </button>
        </div>
      ) : null}
    </div>
  );
}
