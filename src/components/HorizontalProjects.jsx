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
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#141418] via-[#09090B] to-[#11190B] p-6 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(190,242,100,0.22),transparent_55%)]" />
        <div className="relative flex items-end gap-1.5 h-32 w-full max-w-xs justify-center">
          {[32, 68, 48, 92, 60, 100, 74, 42, 86, 54, 96, 38, 70, 44].map(
            (height, idx) => (
              <span
                key={idx}
                style={{ height: `${height}%` }}
                className={`w-2 rounded-full transition-transform duration-500 group-hover:scale-y-110 ${
                  idx % 3 === 0 ? 'bg-[#BEF264]' : 'bg-white/25'
                }`}
              />
            )
          )}
        </div>
        <div className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#BEF264]/80">
          48KHZ // SPATIAL DSP ENGINE
        </div>
      </div>
    );
  }

  if (style === 'architecture') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#16161B] via-[#09090B] to-[#121216] p-6 flex items-center justify-center">
        <div className="absolute inset-0 bg-obsidian-grid opacity-70" />
        <div className="relative w-full max-w-xs rounded-xl border border-white/15 bg-[#09090B]/90 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-mono text-[10px] text-[#BEF264]">⌘ K // COMMAND</span>
            <span className="h-2 w-2 rounded-full bg-[#BEF264]" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-3/4 rounded bg-white/20" />
            <div className="h-2.5 w-1/2 rounded bg-white/10" />
            <div className="mt-3 flex gap-2">
              <span className="h-6 w-16 rounded bg-[#BEF264]/20 border border-[#BEF264]/40" />
              <span className="h-6 w-20 rounded bg-white/5 border border-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'telemetry') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0F130C] via-[#09090B] to-[#131316] p-6 flex items-center justify-center">
        <svg
          viewBox="0 0 320 140"
          className="w-full max-w-sm text-[#BEF264] transition-transform duration-500 group-hover:scale-105"
          fill="none"
        >
          <path
            d="M10 115 C 65 110, 95 30, 160 45 C 215 58, 250 18, 310 25"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M10 125 C 85 120, 120 70, 180 78 C 235 85, 270 52, 310 56"
            stroke="rgba(250,250,250,0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="160" cy="45" r="5" fill="#BEF264" />
          <circle cx="255" cy="30" r="4" fill="#FAFAFA" />
        </svg>
        <div className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
          REALTIME TELEMETRY // 60FPS
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#18181D] via-[#09090B] to-[#0D0D10] p-6 flex items-center justify-center">
      <div className="relative h-36 w-36 rounded-full border border-white/20 flex items-center justify-center transition-transform duration-700 group-hover:rotate-45">
        <div className="h-24 w-24 rounded-full border border-[#BEF264]/60 flex items-center justify-center">
          <div className="h-10 w-10 rounded-full bg-[#BEF264] shadow-[0_0_30px_rgba(190,242,100,0.5)]" />
        </div>
      </div>
      <div className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
        ARCHIVE // MONGODB INDEXED
      </div>
    </div>
  );
}

function ProjectSkeletonCard() {
  return (
    <div className="flex flex-col justify-between w-[85vw] sm:w-[70vw] md:w-[56vw] lg:w-[46vw] xl:w-[42vw] shrink-0 rounded-3xl border border-white/10 bg-[#111115] p-5 sm:p-7 animate-pulse">
      <div className="flex items-center justify-between pb-4">
        <div className="h-3 w-36 rounded bg-white/10" />
        <div className="h-3 w-12 rounded bg-white/10" />
      </div>
      <div className="h-52 sm:h-64 w-full rounded-2xl border border-white/10 bg-white/[0.04]" />
      <div className="mt-6 space-y-3">
        <div className="h-8 w-2/3 rounded bg-white/10" />
        <div className="h-4 w-5/6 rounded bg-white/5" />
        <div className="flex gap-2 pt-4 border-t border-white/10">
          <div className="h-6 w-20 rounded-full bg-white/10" />
          <div className="h-6 w-24 rounded-full bg-white/10" />
          <div className="h-6 w-16 rounded-full bg-white/10" />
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
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#09090B] py-20 sm:py-24"
    >
      {/* Header strip + category filter controls */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 md:px-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#BEF264]">
            03 // SELECTED WORKS
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#FAFAFA]">
            Pinned Showcase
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
                      ? 'bg-[#BEF264] text-[#09090B] font-semibold'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/30 hover:text-[#FAFAFA]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 tabular-nums">
              <span className="text-[#BEF264] font-semibold">
                {totalCount > 0 ? String(activeIndex + 1).padStart(2, '0') : '00'}
              </span>{' '}
              / {String(totalCount).padStart(2, '0')}
            </div>
            <div className="h-[2px] w-24 sm:w-36 bg-white/10 overflow-hidden rounded-full">
              <div
                ref={progressFillRef}
                style={{ transform: 'scaleX(0)' }}
                className="h-full w-full origin-left bg-[#BEF264] will-change-transform"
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
            <div className="rounded-3xl border border-red-400/30 bg-[#111115] p-8 text-center">
              <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#FAFAFA]">
                Unable to Reach Projects API
              </h3>
              <p className="mt-2 text-sm text-zinc-400">{error}</p>
              <button
                type="button"
                onClick={refetch}
                data-cursor="pointer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#BEF264] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#09090B] hover:bg-[#d2f988] transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry Connection</span>
              </button>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="mx-auto max-w-xl px-6 text-center">
            <div className="rounded-3xl border border-white/10 bg-[#111115] p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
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
                  className="group relative flex flex-col justify-between w-[85vw] sm:w-[70vw] md:w-[56vw] lg:w-[46vw] xl:w-[42vw] shrink-0 rounded-3xl border border-white/10 bg-[#111115] p-5 sm:p-7 transition-colors duration-300 hover:border-[#BEF264]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEF264]"
                >
                  {/* Card top metadata */}
                  <div className="flex items-center justify-between gap-4 pb-4">
                    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                      <span className="text-[#BEF264] font-semibold">
                        {displayIndex}
                      </span>
                      <span>//</span>
                      <span>{project.client || project.category}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {project.featured && (
                        <span className="rounded-full border border-[#BEF264]/40 bg-[#BEF264]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#BEF264]">
                          Featured
                        </span>
                      )}
                      <span className="font-mono text-xs text-zinc-500">
                        {project.year || '2026'}
                      </span>
                    </div>
                  </div>

                  {/* Generative visual canvas */}
                  <div className="relative h-52 sm:h-64 w-full overflow-hidden rounded-2xl border border-white/10">
                    <ProjectArtwork style={project.visualStyle} />
                  </div>

                  {/* Card bottom title + stack */}
                  <div className="mt-6 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#FAFAFA] group-hover:text-[#BEF264] transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-base text-zinc-400 line-clamp-2">
                          {project.subtitle || project.summary}
                        </p>
                      </div>

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#FAFAFA] transition-all duration-300 group-hover:bg-[#BEF264] group-hover:text-[#09090B] group-hover:border-[#BEF264]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400"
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
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 md:px-16 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
        <span>
          {IS_LOCAL_JSON_MODE
            ? 'JSON DATA FEED // FRONTEND PREVIEW'
            : 'LIVE MONGODB FEED // GET /API/PROJECTS'}
        </span>
        <span className="text-zinc-400">CLICK ANY CARD FOR DOSSIER ↗</span>
      </div>
    </section>
  );
}
