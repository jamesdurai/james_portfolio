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
    <footer className="bg-[#120B18] border-t border-[var(--border-subtle)] px-6 py-10 sm:px-10 md:px-16">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA]/75">
          <span className="text-[#FDF4FF]">© 2026 JD DIGITAL AGENCY</span>
          <span>//</span>
          <span>CREATIVE &amp; MOTION ENGINEERING</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] hover:text-[#FB7185] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] hover:text-[#FB7185] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] hover:text-[#FB7185] transition-colors"
          >
            X / Twitter
          </a>
          <MagneticButton
            onClick={scrollToTop}
            strength={0.3}
            aria-label="Back to top"
            className="h-10 w-10 rounded-full border border-[#F472B6]/25 bg-[#1E1326] text-[#FDF4FF] hover:border-[#FB7185] hover:text-[#FB7185] transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
