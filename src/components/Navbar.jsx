import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useLenis } from './SmoothScroll';
import { HERO_META } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Agency', target: '#about' },
  { label: 'Capabilities', target: '#stack' },
  { label: 'Case Studies', target: '#work' },
  { label: 'Contact', target: '#contact' },
];

/**
 * Navbar
 * Floating glass navigation pill anchored cleanly at the top center,
 * wired to Lenis smooth anchor scrolling.
 */
export default function Navbar() {
  const lenis = useLenis();

  const handleNavigate = (e, target) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: -24, duration: 1.25 });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-[var(--border-subtle)] bg-[#120B18]/75 px-4 py-2.5 sm:px-6 backdrop-blur-xl shadow-[0_12px_40px_rgba(8,3,14,0.55)] pointer-events-auto"
      >
        <a
          href="#hero"
          onClick={(e) => handleNavigate(e, '#hero')}
          data-cursor="pointer"
          className="flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] uppercase text-[#FDF4FF] hover:text-[#FB7185] transition-colors"
        >
          <span className="h-2 w-2 rounded-full bg-[#FB7185] shadow-[0_0_10px_#FB7185]" />
          <span className="font-semibold">{HERO_META.monogram}</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={item.target}
              onClick={(e) => handleNavigate(e, item.target)}
              data-cursor="pointer"
              className="group relative font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] hover:text-[#FDF4FF] transition-colors"
            >
              <span>{item.label}</span>
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-gradient-to-r from-[#FB7185] to-[#F472B6] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <MagneticButton
          as="a"
          href="#contact"
          onClick={(e) => handleNavigate(e, '#contact')}
          strength={0.28}
          className="rounded-full bg-gradient-to-r from-[#FB7185] to-[#F472B6] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#120B18] hover:brightness-110 transition-all shadow-[0_0_20px_rgba(251,113,133,0.25)]"
        >
          <span>Start a Project</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </MagneticButton>
      </nav>
    </header>
  );
}
