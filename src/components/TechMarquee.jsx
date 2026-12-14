import { TECH_STACK_ROW_1, TECH_STACK_ROW_2 } from '../data/portfolioData';

function MarqueePill({ item }) {
  return (
    <div
      data-cursor="pointer"
      className="group flex items-center gap-4 rounded-full border border-[var(--border-subtle)] bg-[#1E1326] px-6 py-3.5 transition-all duration-300 hover:border-[#F472B6]/70 hover:bg-[#291A34]"
    >
      <span className="h-2 w-2 rounded-full bg-[#A78BFA]/50 transition-colors duration-300 group-hover:bg-[#FB7185] group-hover:shadow-[0_0_10px_#FB7185]" />
      <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FDF4FF] whitespace-nowrap">
        {item.name}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]/80 border-l border-[var(--border-subtle)] pl-3 whitespace-nowrap group-hover:text-[#F472B6] transition-colors">
        {item.category}
      </span>
    </div>
  );
}

/**
 * TechMarquee
 * Infinite dual-row GPU-composited marquee showcasing frontend and creative motion stack.
 * Pauses gracefully on hover.
 */
export default function TechMarquee() {
  const row1Loop = [...TECH_STACK_ROW_1, ...TECH_STACK_ROW_1];
  const row2Loop = [...TECH_STACK_ROW_2, ...TECH_STACK_ROW_2];

  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-[#120B18] py-20 sm:py-24 border-y border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-16 mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FB7185]">
            02 // AGENCY CAPABILITIES
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#FDF4FF]">
            Core Stack &amp; Motion Tooling
          </h2>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A78BFA]/75">
          HOVER TRACK TO INSPECT // DUAL-AXIS STREAM
        </p>
      </div>

      {/* Edge gradient masks */}
      <div className="marquee-wrapper relative flex flex-col gap-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-[#120B18] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-[#120B18] to-transparent"
        />

        {/* Row 1 -> Left */}
        <div className="overflow-hidden">
          <div className="animate-marquee-left gap-4 pr-4">
            {row1Loop.map((item, idx) => (
              <MarqueePill key={`r1-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2 -> Right */}
        <div className="overflow-hidden">
          <div className="animate-marquee-right gap-4 pr-4">
            {row2Loop.map((item, idx) => (
              <MarqueePill key={`r2-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
