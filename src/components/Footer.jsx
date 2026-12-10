import { ArrowUp } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useLenis } from './SmoothScroll';

export default function Footer() {
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#09090B] border-t border-white/10 px-6 py-10 sm:px-10 md:px-16">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
          <span className="text-[#FAFAFA]">© 2026 JAMES VANCE</span>
          <span>//</span>
          <span>CRAFTED WITH LENIS + GSAP</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 hover:text-[#BEF264] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 hover:text-[#BEF264] transition-colors"
          >
            X / Twitter
          </a>
          <MagneticButton
            onClick={scrollToTop}
            strength={0.3}
            aria-label="Back to top"
            className="h-10 w-10 rounded-full border border-white/15 bg-white/[0.03] text-[#FAFAFA] hover:border-[#BEF264] hover:text-[#BEF264] transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
