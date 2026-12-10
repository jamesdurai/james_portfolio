import { useRef, useEffect } from 'react';
import gsap from 'gsap';

/**
 * MagneticButton
 * Applies springy GSAP magnetic attraction toward the pointer on hover,
 * and subtly shifts inner content for a layered parallax feel.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.35,
  innerStrength = 0.18,
  as: Component = 'button',
  cursorType = 'pointer',
  cursorText = '',
  onClick,
  ...rest
}) {
  const buttonRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const node = buttonRef.current;
    const inner = innerRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion || !hasFinePointer) return;

    const xTo = gsap.quickTo(node, 'x', {
      duration: 0.55,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(node, 'y', {
      duration: 0.55,
      ease: 'power3.out',
    });
    const innerXTo = inner
      ? gsap.quickTo(inner, 'x', { duration: 0.45, ease: 'power3.out' })
      : null;
    const innerYTo = inner
      ? gsap.quickTo(inner, 'y', { duration: 0.45, ease: 'power3.out' })
      : null;

    const handleMouseMove = (e) => {
      const rect = node.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      xTo(relX * strength);
      yTo(relY * strength);

      if (innerXTo && innerYTo) {
        innerXTo(relX * innerStrength);
        innerYTo(relY * innerStrength);
      }
    };

    const handleMouseLeave = () => {
      gsap.to(node, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.4)',
      });
      if (inner) {
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.4)',
        });
      }
    };

    node.addEventListener('mousemove', handleMouseMove);
    node.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      node.removeEventListener('mousemove', handleMouseMove);
      node.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(node);
      if (inner) gsap.killTweensOf(inner);
    };
  }, [strength, innerStrength]);

  return (
    <Component
      ref={buttonRef}
      onClick={onClick}
      data-cursor={cursorType}
      data-cursor-text={cursorText}
      className={`relative inline-flex items-center justify-center will-change-transform ${className}`}
      {...rest}
    >
      <span
        ref={innerRef}
        className="inline-flex items-center justify-center gap-2 pointer-events-none will-change-transform"
      >
        {children}
      </span>
    </Component>
  );
}
