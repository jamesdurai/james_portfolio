import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, ArrowUpRight, RefreshCw } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { IS_LOCAL_JSON_MODE } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'creative', label: 'Creative' },
  { id: 'systems', label: 'Systems' },
];

function ProjectArtwork({ style }) {
  if (style === 'waveform') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#281833] via-[#120B18] to-[#2B1426] p-6 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(251,113,133,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_80%,rgba(244,114,182,0.18),transparent_55%)]" />
        <div className="relative flex items-end gap-1.5 h-32 w-full max-w-xs justify-center">
          {[32, 68, 48, 92, 60, 100, 74, 42, 86, 54, 96, 38, 70, 44].map(
            (height, idx) => (
              <span
                key={idx}
                style={{ height: `${height}%` }}
                className={`w-2 rounded-full transition-transform duration-500 group-hover:scale-y-110 ${
                  idx % 3 === 0
                    ? 'bg-gradient-to-t from-[#FB7185] to-[#F472B6]'
                    : 'bg-[#FDF4FF]/25'
                }`}
              />
            )
          )}
        </div>
        <div className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FB7185]/90">
          48KHZ // SPATIAL DSP ENGINE
        </div>
      </div>
    );
  }

  if (style === 'architecture') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#261630] via-[#120B18] to-[#1E1326] p-6 flex items-center justify-center">
        <div className="absolute inset-0 bg-plum-grid opacity-75" />
        <div className="relative w-full max-w-xs rounded-xl border border-[#F472B6]/25 bg-[#120B18]/90 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
            <span className="font-mono text-[10px] text-[#FB7185]">⌘ K // COMMAND</span>
            <span className="h-2 w-2 rounded-full bg-[#F472B6]" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-3/4 rounded bg-[#FDF4FF]/20" />
            <div className="h-2.5 w-1/2 rounded bg-[#A78BFA]/20" />
            <div className="mt-3 flex gap-2">
              <span className="h-6 w-16 rounded bg-[#FB7185]/20 border border-[#FB7185]/45" />
              <span className="h-6 w-20 rounded bg-[#F472B6]/10 border border-[var(--border-subtle)]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'telemetry') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2A152C] via-[#120B18] to-[#1E1326] p-6 flex items-center justify-center">
        <svg
          viewBox="0 0 320 140"
          className="w-full max-w-sm text-[#FB7185] transition-transform duration-500 group-hover:scale-105"
          fill="none"
        >
          <path
            d="M10 115 C 65 110, 95 30, 160 45 C 215 58, 250 18, 310 25"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M10 125 C 85 120, 120 70, 180 78 C 235 85, 270 52, 310 56"
            stroke="rgba(167,139,250,0.4)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="160" cy="45" r="5" fill="#F472B6" />
          <circle cx="255" cy="30" r="4" fill="#FDF4FF" />
        </svg>
        <div className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
          REALTIME TELEMETRY // 60FPS
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#271834] via-[#120B18] to-[#1E1326] p-6 flex items-center justify-center">
      <div className="relative h-36 w-36 rounded-full border border-[#A78BFA]/30 flex items-center justify-center transition-transform duration-700 group-hover:rotate-45">
        <div className="h-24 w-24 rounded-full border border-[#F472B6]/60 flex items-center justify-center">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#FB7185] to-[#F472B6] shadow-[0_0_30px_rgba(251,113,133,0.55)]" />
        </div>
      </div>
      <div className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
        ARCHIVE // MONGODB INDEXED
      </div>
    </div>
  );
}

function ProjectSkeletonCard() {
  return (
    <div className="flex flex-col justify-between w-[85vw] sm:w-[70vw] md:w-[56vw] lg:w-[46vw] xl:w-[42vw] shrink-0 rounded-3xl border border-[var(--border-subtle)] bg-[#1E1326] p-5 sm:p-7 animate-pulse">
      <div className="flex items-center justify-between pb-4">
        <div className="h-3 w-36 rounded bg-[#F472B6]/15" />
        <div className="h-3 w-12 rounded bg-[#F472B6]/15" />
      </div>
      <div className="h-52 sm:h-64 w-full rounded-2xl border border-[var(--border-subtle)] bg-[#120B18]/50" />
      <div className="mt-6 space-y-3">
        <div className="h-8 w-2/3 rounded bg-[#F472B6]/15" />
        <div className="h-4 w-5/6 rounded bg-[#F472B6]/10" />
        <div className="flex gap-2 pt-4 border-t border-[var(--border-subtle)]">
          <div className="h-6 w-20 rounded-full bg-[#F472B6]/15" />
          <div className="h-6 w-24 rounded-full bg-[#F472B6]/15" />
          <div className="h-6 w-16 rounded-full bg-[#F472B6]/15" />
        </div>
      </div>
    </div>
  );
}

/**
 * HorizontalProjects
 * Pinned vertical-to-horizontal showcase backed by GET /api/projects.
 * Supports category filtering, loading skeleton states, error retry,
 * and recalculates ScrollTrigger track bounds when live data resolves.
 */
export default function HorizontalProjects({ onSelectProject, onNotify }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { projects, category, setCategory, isLoading, error, refetch } =
    useProjects('all');

  useEffect(() => {
    if (error) {
      onNotify?.({
        type: 'error',
        title: 'Projects Sync Error',
        description: error,
      });
    }
  }, [error, onNotify]);

  useEffect(() => {
    setActiveIndex(0);
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = 'scaleX(0)';
    }
  }, [category, projects.length]);

  useEffect(() => {
    if (isLoading || !projects.length) return;

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set(track, { x: 0 });

      const getScrollAmount = () => {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
      };

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(700, getScrollAmount())}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressFillRef.current) {
              progressFillRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length)
            );
            setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [isLoading, projects]);

  const totalCount = projects.length;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#120B18] py-20 sm:py-24"
    >
      {/* Header strip + category filter controls */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 md:px-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FB7185]">
            03 // CLIENT CASE STUDIES
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#FDF4FF]">
            Selected Agency Work
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-5">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTERS.map((filter) => {
              const active = category === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-cursor="pointer"
                  onClick={() => setCategory(filter.id)}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#FB7185] to-[#F472B6] text-[#120B18] font-semibold'
                      : 'border border-[var(--border-subtle)] bg-[#1E1326]/70 text-[#A78BFA] hover:border-[#F472B6]/45 hover:text-[#FDF4FF]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA] tabular-nums">
              <span className="text-[#FB7185] font-semibold">
                {totalCount > 0 ? String(activeIndex + 1).padStart(2, '0') : '00'}
              </span>{' '}
              / {String(totalCount).padStart(2, '0')}
            </div>
            <div className="h-[2px] w-24 sm:w-36 bg-[#F472B6]/15 overflow-hidden rounded-full">
              <div
                ref={progressFillRef}
                style={{ transform: 'scaleX(0)' }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#FB7185] to-[#F472B6] will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal pinned track / loading skeleton / error state */}
      <div ref={viewportRef} className="w-full overflow-hidden my-auto py-8">
        {isLoading ? (
          <div className="flex items-stretch gap-6 sm:gap-10 px-6 sm:px-10 md:px-16 w-max">
            <ProjectSkeletonCard />
            <ProjectSkeletonCard />
            <ProjectSkeletonCard />
          </div>
        ) : error ? (
          <div className="mx-auto max-w-xl px-6">
            <div className="rounded-3xl border border-red-400/30 bg-[#1E1326] p-8 text-center">
              <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#FDF4FF]">
                Unable to Reach Projects API
              </h3>
              <p className="mt-2 text-sm text-[#A78BFA]">{error}</p>
              <button
                type="button"
                onClick={refetch}
                data-cursor="pointer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FB7185] to-[#F472B6] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#120B18] hover:brightness-110 transition-all"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry Connection</span>
              </button>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="mx-auto max-w-xl px-6 text-center">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[#1E1326] p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
                No projects found for category &ldquo;{category}&rdquo;.
              </p>
            </div>
          </div>
        ) : (
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 sm:gap-10 px-6 sm:px-10 md:px-16 w-max will-change-transform"
          >
            {projects.map((project, idx) => {
              const stack = project.techStack || project.tags || [];
              const displayIndex =
                project.index || String(idx + 1).padStart(2, '0');

              return (
                <article
                  key={project._id || project.slug || project.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject?.(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject?.(project);
                    }
                  }}
                  data-cursor="view"
                  data-cursor-text="VIEW"
                  className="group relative flex flex-col justify-between w-[85vw] sm:w-[70vw] md:w-[56vw] lg:w-[46vw] xl:w-[42vw] shrink-0 rounded-3xl border border-[var(--border-subtle)] bg-[#1E1326] p-5 sm:p-7 transition-colors duration-300 hover:border-[#F472B6]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FB7185]"
                >
                  {/* Card top metadata */}
                  <div className="flex items-center justify-between gap-4 pb-4">
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]">
                      <span className="text-[#FB7185] font-semibold">
                        {displayIndex}
                      </span>
                      <span>//</span>
                      <span>{project.client || project.category}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {project.featured && (
                        <span className="rounded-full border border-[#F472B6]/45 bg-[#F472B6]/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F472B6]">
                          Featured
                        </span>
                      )}
                      <span className="font-mono text-xs text-[#A78BFA]/70">
                        {project.year || '2026'}
                      </span>
                    </div>
                  </div>

                  {/* Generative visual canvas */}
                  <div className="relative h-52 sm:h-64 w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
                    <ProjectArtwork style={project.visualStyle} />
                  </div>

                  {/* Card bottom title + stack */}
                  <div className="mt-6 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#FDF4FF] group-hover:text-[#FB7185] transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-base text-[#A78BFA] line-clamp-2">
                          {project.subtitle || project.summary}
                        </p>
                      </div>

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F472B6]/25 bg-[#120B18]/40 text-[#FDF4FF] transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-[#FB7185] group-hover:to-[#F472B6] group-hover:text-[#120B18] group-hover:border-[#FB7185]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-subtle)] bg-[#120B18]/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A78BFA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom cue */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 md:px-16 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#A78BFA]/70">
        <span>
          {IS_LOCAL_JSON_MODE
            ? 'JSON DATA FEED // FRONTEND PREVIEW'
            : 'LIVE MONGODB FEED // GET /API/PROJECTS'}
        </span>
        <span className="text-[#A78BFA]">CLICK ANY CARD FOR CASE STUDY ↗</span>
      </div>
    </section>
  );
}
