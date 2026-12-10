import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useLenis } from './SmoothScroll';
import { HERO_META } from '../data/portfolioData';

/**
 * Hero
 * Kinetic hero featuring masked character/word reveals wrapped in overflow-hidden
 * containers that animate upward sequentially on mount/preloader handoff.
 */
export default function Hero({ ready = true }) {
  const sectionRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!ready) return;

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const chars = gsap.utils.toArray('.hero-char');
      const metaItems = gsap.utils.toArray('.hero-meta-reveal');

      if (prefersReducedMotion) {
        gsap.set([...chars, ...metaItems], { yPercent: 0, opacity: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        chars,
        { yPercent: 115, rotateZ: 3, opacity: 0 },
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.022,
        }
      ).fromTo(
        metaItems,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
        },
        '-=0.55'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (target) => {
    if (lenis) {
      lenis.scrollTo(target, { offset: -20, duration: 1.3 });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#09090B] bg-obsidian-grid px-6 pt-32 pb-12 sm:px-10 md:px-16 md:pt-36 md:pb-16"
    >
      {/* Subtle ambient lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#BEF264]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[380px] w-[380px] rounded-full bg-[#BEF264]/5 blur-[130px]"
      />

      {/* Top metadata strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 hero-meta-reveal opacity-0">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#BEF264] shadow-[0_0_12px_#BEF264]" />
          <span>{HERO_META.availability}</span>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
          <span>{HERO_META.location}</span>
          <span className="hidden sm:inline text-zinc-600">//</span>
          <span className="hidden sm:inline text-[#FAFAFA]">60FPS MOTION SYSTEMS</span>
        </div>
      </div>

      {/* Main kinetic display headline */}
      <div className="relative z-10 mx-auto w-full max-w-7xl my-auto py-12 md:py-16">
        <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#BEF264] hero-meta-reveal opacity-0">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{HERO_META.role}</span>
        </div>

        <h1
          aria-label={HERO_META.headlineLines.join(' ')}
          className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3.1rem,9.8vw,9.5rem)] text-[#FAFAFA]"
        >
          {HERO_META.headlineLines.map((line, lineIdx) => {
            const words = line.split(' ');
            const isAccentLine = lineIdx === 1;

            return (
              <span key={line} className="block overflow-hidden py-1">
                <span className="inline-flex flex-wrap gap-x-[0.24em]">
                  {words.map((word, wordIdx) => (
                    <span
                      key={`${lineIdx}-${wordIdx}`}
                      className="inline-flex overflow-hidden"
                    >
                      {word.split('').map((char, charIdx) => (
                        <span
                          key={`${lineIdx}-${wordIdx}-${charIdx}`}
                          className={`hero-char text-[120px] inline-block will-change-transform ${
                            isAccentLine && wordIdx === 0
                              ? 'text-[#BEF264]'
                              : 'text-[#FAFAFA]'
                          }`}
                          style={{ opacity: 0 }}
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                  ))}
                </span>
              </span>
            );
          })}
        </h1>
      </div>

      {/* Bottom editorial split: narrative + magnetic CTAs */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-white/10 pt-8 hero-meta-reveal opacity-0">
        <p className="max-w-xl text-base sm:text-lg leading-relaxed text-zinc-400">
          {HERO_META.subcopy}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton
            onClick={() => scrollTo('#work')}
            strength={0.35}
            className="rounded-full bg-[#BEF264] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#09090B] hover:bg-[#d2f988] transition-colors shadow-[0_0_30px_rgba(190,242,100,0.2)]"
          >
            <span>Explore Selected Work</span>
            <ArrowDownRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            onClick={() => scrollTo('#contact')}
            strength={0.28}
            className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FAFAFA] hover:border-[#BEF264]/60 hover:text-[#BEF264] transition-colors"
          >
            <span>Start a Brief</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
