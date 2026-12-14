import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * CustomCursor
 * High-precision cursor ring that tracks the pointer via GSAP quickTo.
 * Scales up and reveals a "VIEW" pill over project cards (`data-cursor="view"`),
 * and expands subtly on interactive controls.
 */
export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'view'
  const [cursorLabel, setCursorLabel] = useState('VIEW');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) return;

    document.body.classList.add('custom-cursor-active');

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.24, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.24, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });

    const hasMovedRef = { current: false };

    const handleMouseMove = (e) => {
      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        setIsVisible(true);
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const viewEl = target.closest('[data-cursor="view"]');
      if (viewEl) {
        const customText = viewEl.getAttribute('data-cursor-text');
        setCursorLabel(customText || 'VIEW');
        setCursorMode('view');
        return;
      }

      const pointerEl = target.closest(
        '[data-cursor="pointer"], a, button, input, textarea, select, [role="button"]'
      );
      if (pointerEl) {
        setCursorMode('pointer');
        return;
      }

      setCursorMode('default');
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, []);

  const isView = cursorMode === 'view';
  const isPointer = cursorMode === 'pointer';

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[90] hidden md:block transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Outer ring / VIEW pill */}
      <div
        ref={ringRef}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
            isView
              ? 'h-12 px-5 bg-gradient-to-r from-[#FB7185] to-[#F472B6] text-[#120B18] shadow-[0_0_30px_rgba(251,113,133,0.45)] scale-100'
              : isPointer
              ? 'h-12 w-12 border border-[#FB7185]/90 bg-[#FB7185]/12 scale-110'
              : 'h-9 w-9 border border-[#FDF4FF]/45 bg-transparent scale-100'
          }`}
        >
          {isView && (
            <span className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase whitespace-nowrap">
              {cursorLabel} ↗
            </span>
          )}
        </div>
      </div>

      {/* Inner precision dot */}
      <div
        ref={dotRef}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`rounded-full transition-all duration-200 ${
            isView
              ? 'h-0 w-0 opacity-0'
              : isPointer
              ? 'h-1.5 w-1.5 bg-[#FB7185]'
              : 'h-1.5 w-1.5 bg-[#FDF4FF]'
          }`}
        />
      </div>
    </div>
  );
}
