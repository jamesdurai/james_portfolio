import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Preloader
 * Full-screen obsidian curtain reveal with an incrementing counter (00 -> 100)
 * that slides upward using the exact cubic-bezier(0.76, 0, 0.24, 1) curve.
 */
export default function Preloader({ onRevealStart, onComplete }) {
  const [count, setCount] = useState(0);
  const [isLifting, setIsLifting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const curtainRef = useRef(null);
  const progressBarRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setCount(100);
      onRevealStart?.();
      setIsDone(true);
      onComplete?.();
      return;
    }

    const counterState = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        if (hasTriggeredRef.current) return;
        hasTriggeredRef.current = true;
        setIsLifting(true);
        // Trigger hero character reveal slightly before the curtain finishes clearing
        window.setTimeout(() => {
          onRevealStart?.();
        }, 280);
      },
    });

    tl.to(counterState, {
      value: 100,
      duration: 1.55,
      ease: 'power3.inOut',
      onUpdate: () => {
        const current = Math.round(counterState.value);
        setCount(current);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${current / 100})`;
        }
      },
    });

    return () => {
      tl.kill();
    };
  }, [onComplete, onRevealStart]);

  const handleTransitionEnd = (e) => {
    if (e.target === curtainRef.current && e.propertyName === 'transform' && isLifting) {
      setIsDone(true);
      onComplete?.();
    }
  };

  if (isDone) return null;

  const formattedCount = String(count).padStart(2, '0');

  return (
    <div
      ref={curtainRef}
      onTransitionEnd={handleTransitionEnd}
      style={{
        transform: isLifting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition: 'transform 0.95s cubic-bezier(0.76, 0, 0.24, 1)',
      }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#120B18] text-[#FDF4FF] px-6 py-8 md:px-12 md:py-10 will-change-transform select-none border-b border-[var(--border-subtle)]"
      aria-hidden={isLifting}
    >
      {/* Top status bar */}
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#A78BFA]">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FB7185] animate-pulse shadow-[0_0_10px_#FB7185]" />
          <span>JAMES VANCE — PORTFOLIO // 2026</span>
        </div>
        <span className="hidden sm:inline">INITIALIZING MOTION ENGINE</span>
      </div>

      {/* Center editorial cue */}
      <div className="flex flex-col gap-4 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#FB7185]">
          [ SYSTEM CALIBRATION ]
        </p>
        <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[0.95] text-[#FDF4FF]">
          KINETIC INTERFACES
          <br />
          <span className="text-[#A78BFA]/75">TUNED TO 60FPS.</span>
        </h2>
      </div>

      {/* Bottom counter + hairline progress */}
      <div className="flex flex-col gap-5">
        <div className="flex items-end justify-between gap-6">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#A78BFA]/70">
            <div>LENIS + GSAP SCROLLTRIGGER</div>
            <div className="text-[#A78BFA] mt-1">LOADING ASSETS &amp; SHADERS</div>
          </div>

          <div className="flex items-baseline gap-1.5 font-display tabular-nums leading-none">
            <span className="text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tighter text-[#FDF4FF]">
              {formattedCount}
            </span>
            <span className="font-mono text-lg sm:text-2xl font-semibold text-[#F472B6]">
              %
            </span>
          </div>
        </div>

        {/* Hairline progress rail */}
        <div className="h-[2px] w-full bg-[#F472B6]/15 overflow-hidden">
          <div
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#FB7185] to-[#F472B6] will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
