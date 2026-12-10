import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BIO_PARAGRAPH } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { metric: '60 FPS', label: 'Consistent Render Target' },
  { metric: '18+', label: 'Awwwards / FWA Mentions' },
  { metric: '0.4s', label: 'Median Interaction Latency' },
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
      className="relative bg-[#09090B] px-6 py-28 sm:px-10 md:px-16 md:py-40 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left editorial label */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#BEF264]">
              01 // PHILOSOPHY
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA]">
              Motion as Architecture,
              <br />
              <span className="text-zinc-500">Not Decoration.</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-1 gap-6 border-t border-white/10 pt-6">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FAFAFA]">
                  {item.metric}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mt-1">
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
            className="font-display text-[clamp(1.65rem,3.4vw,3.1rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-[#FAFAFA]"
          >
            {words.map((word, idx) => {
              const isAccent =
                word.toLowerCase().includes('60fps') ||
                word.toLowerCase().includes('tactile') ||
                word.toLowerCase().includes('instruments.');

              return (
                <span
                  key={`${word}-${idx}`}
                  className={`bio-scrub-word inline-block mr-[0.28em] opacity-20 will-change-[opacity] ${
                    isAccent ? 'text-[#BEF264]' : 'text-[#FAFAFA]'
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
