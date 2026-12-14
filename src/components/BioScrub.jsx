import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BIO_PARAGRAPH } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { metric: '60 FPS', label: 'Production Render Standard' },
  { metric: '18+', label: 'Awwwards / FWA Recognitions' },
  { metric: '98%', label: 'Client Retention Rate' },
];

/**
 * BioScrub
 * Scroll-triggered editorial About paragraph where each word transitions
 * from opacity-20 to opacity-100 scrubbed directly to scroll progress.
 */
export default function BioScrub() {
  const sectionRef = useRef(null);
  const paragraphRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const words = gsap.utils.toArray('.bio-scrub-word');
      if (!words.length) return;

      if (prefersReducedMotion) {
        gsap.set(words, { opacity: 1 });
        return;
      }

      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: paragraphRef.current,
            start: 'top 78%',
            end: 'bottom 42%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = BIO_PARAGRAPH.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#120B18] px-6 py-28 sm:px-10 md:px-16 md:py-40 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left editorial label */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FB7185]">
              01 // AGENCY PHILOSOPHY
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FDF4FF]">
              Motion as Architecture,
              <br />
              <span className="text-[#A78BFA]">Not Decoration.</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-6">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FDF4FF]">
                  {item.metric}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A78BFA]/80 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right scroll-scrubbed word opacity paragraph */}
        <div className="lg:col-span-8 flex items-center">
          <p
            ref={paragraphRef}
            className="font-display text-[clamp(1.65rem,3.4vw,3.1rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-[#FDF4FF]"
          >
            {words.map((word, idx) => {
              const lower = word.toLowerCase();
              const isPrimaryAccent =
                lower.includes('60fps') || lower.includes('tactile');
              const isSecondaryAccent = lower.includes('instruments.');

              return (
                <span
                  key={`${word}-${idx}`}
                  className={`bio-scrub-word inline-block mr-[0.28em] opacity-20 will-change-[opacity] ${
                    isPrimaryAccent
                      ? 'text-[#FB7185]'
                      : isSecondaryAccent
                      ? 'text-[#F472B6]'
                      : 'text-[#FDF4FF]'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
