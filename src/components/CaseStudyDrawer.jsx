import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Code2, Layers, X } from 'lucide-react';
import MagneticButton from './MagneticButton';

/**
 * CaseStudyDrawer
 * Accessible slide-over modal presenting full architectural & motion details
 * for the selected MongoDB project document.
 */
export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const stack = project.techStack || project.tags || [];
  const metrics = project.metrics || [];
  const deliverables = project.deliverables || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      className="fixed inset-0 z-[80] flex justify-end"
    >
      {/* Obsidian backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity"
      />

      {/* Slide-over panel */}
      <aside className="drawer-scroll relative z-10 h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#0D0D10] text-[#FAFAFA] p-6 sm:p-10 shadow-2xl">
        {/* Sticky drawer header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#BEF264]">
            <span>CASE STUDY // {project.index || '01'}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{project.category}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{project.year || '2026'}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            data-cursor="pointer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#FAFAFA] hover:border-[#BEF264] hover:text-[#BEF264] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Title & Metadata */}
        <div className="mt-8">
          <h2
            id="drawer-project-title"
            className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95]"
          >
            {project.title}
          </h2>
          {project.subtitle && (
            <p className="mt-3 text-lg text-zinc-300">{project.subtitle}</p>
          )}

          <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-[#121216] p-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                CLIENT
              </div>
              <div className="mt-1 text-sm font-medium text-[#FAFAFA]">
                {project.client || 'Studio Commission'}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                ROLE
              </div>
              <div className="mt-1 text-sm font-medium text-[#FAFAFA]">
                {project.role || 'Lead Engineer'}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                TIMELINE
              </div>
              <div className="mt-1 text-sm font-medium text-[#FAFAFA]">
                {project.duration || '8 Weeks'}
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        {metrics.length > 0 && (
          <div className="mt-8 grid grid-cols-3 gap-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#BEF264]">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Narrative sections */}
        <div className="mt-8 space-y-6 text-zinc-300 leading-relaxed">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">
              OVERVIEW
            </h3>
            <p>{project.summary}</p>
          </div>

          {(project.challenge || project.solution) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 pt-6">
              {project.challenge && (
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">
                    THE CHALLENGE
                  </h3>
                  <p className="text-sm text-zinc-400">{project.challenge}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#BEF264] mb-2">
                    ARCHITECTURE &amp; MOTION
                  </h3>
                  <p className="text-sm text-zinc-300">{project.solution}</p>
                </div>
              )}
            </div>
          )}

          {/* Deliverables */}
          {deliverables.length > 0 && (
            <div className="border-t border-white/10 pt-6">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">
                <Layers className="h-3.5 w-3.5 text-[#BEF264]" />
                <span>KEY DELIVERABLES</span>
              </h3>
              <ul className="space-y-2.5">
                {deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#BEF264] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <MagneticButton
                as="a"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                strength={0.28}
                className="rounded-full bg-[#BEF264] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#09090B] hover:bg-[#d2f988] transition-colors"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            )}

            {project.repoUrl && (
              <MagneticButton
                as="a"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                strength={0.24}
                className="rounded-full border border-white/15 bg-white/[0.03] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FAFAFA] hover:border-[#BEF264]/60 hover:text-[#BEF264] transition-colors"
              >
                <Code2 className="h-4 w-4" />
                <span>Repository</span>
              </MagneticButton>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            data-cursor="pointer"
            className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-[#FAFAFA] transition-colors"
          >
            [ ESC ]
          </button>
        </div>
      </aside>
    </div>
  );
}
