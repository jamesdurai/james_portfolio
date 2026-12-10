import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_TYPES = [
  'Interactive Flagship',
  'Design System + Motion',
  'WebGL / Product Launch',
  'Creative Frontend Audit',
];

const BUDGET_TIERS = ['$10k – $15k', '$15k – $30k', '$30k – $60k', '$60k+'];

/**
 * ContactSection
 * Animated editorial inquiry form wired directly to POST /api/contact.
 */
export default function ContactSection() {
  const sectionRef = useRef(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_TIERS[1],
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const items = gsap.utils.toArray('.contact-reveal');
      if (!items.length || prefersReducedMotion) return;

      gsap.fromTo(
        items,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to send brief right now. Please try again.'
        );
      }

      setStatus('success');
      setFeedback(
        `Brief received (${data.id || 'confirmed'}). I will reply within 24 hours.`
      );
      setFormState((prev) => ({
        ...prev,
        name: '',
        email: '',
        message: '',
      }));
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Network error while sending inquiry.');
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#09090B] px-6 py-28 sm:px-10 md:px-16 md:py-36 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-14">
        {/* Left column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div className="contact-reveal">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#BEF264]">
              04 // INITIATE BRIEF
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#FAFAFA]">
              LET&apos;S BUILD
              <br />
              SOMETHING
              <br />
              <span className="text-[#BEF264]">KINETIC.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
              Currently booking select Q2/Q3 engagements for high-craft product
              launches, interactive brand experiences, and motion engineering.
            </p>
          </div>

          <div className="contact-reveal space-y-4 border-t border-white/10 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">DIRECT MAIL</span>
              <a
                href="mailto:hello@jamesvance.studio"
                data-cursor="pointer"
                className="text-[#FAFAFA] hover:text-[#BEF264] transition-colors"
              >
                hello@jamesvance.studio
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">TIMEZONE</span>
              <span className="text-[#FAFAFA]">PST (UTC-8)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-500">RESPONSE SLA</span>
              <span className="text-[#BEF264]">&lt; 24 HOURS</span>
            </div>
          </div>
        </div>

        {/* Right column: Animated Form */}
        <div className="lg:col-span-7 contact-reveal">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-[#111115] p-6 sm:p-10 space-y-8 shadow-2xl"
          >
            {/* Scope selector */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-3">
                01 // ENGAGEMENT SCOPE
              </label>
              <div className="flex flex-wrap gap-2.5">
                {PROJECT_TYPES.map((type) => {
                  const active = formState.projectType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      data-cursor="pointer"
                      onClick={() =>
                        setFormState((prev) => ({ ...prev, projectType: type }))
                      }
                      className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                        active
                          ? 'bg-[#BEF264] text-[#09090B] font-semibold'
                          : 'border border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/30'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget selector */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-3">
                02 // ESTIMATED BUDGET
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {BUDGET_TIERS.map((tier) => {
                  const active = formState.budget === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      data-cursor="pointer"
                      onClick={() =>
                        setFormState((prev) => ({ ...prev, budget: tier }))
                      }
                      className={`rounded-xl px-3 py-2.5 font-mono text-xs transition-all ${
                        active
                          ? 'border border-[#BEF264] bg-[#BEF264]/15 text-[#BEF264] font-semibold'
                          : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-[#FAFAFA]'
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
                >
                  03 // YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Elena Rostova"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full border-b border-white/15 bg-transparent py-3 text-base text-[#FAFAFA] placeholder:text-zinc-600 focus:border-[#BEF264] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
                >
                  04 // WORK EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="elena@studio.io"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full border-b border-white/15 bg-transparent py-3 text-base text-[#FAFAFA] placeholder:text-zinc-600 focus:border-[#BEF264] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
              >
                05 // PROJECT BRIEF &amp; TIMELINE
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                placeholder="Tell me about the product, launch window, and desired motion feel..."
                value={formState.message}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
                className="w-full resize-none border-b border-white/15 bg-transparent py-3 text-base text-[#FAFAFA] placeholder:text-zinc-600 focus:border-[#BEF264] focus:outline-none transition-colors"
              />
            </div>

            {/* Feedback Banner */}
            {status !== 'idle' && feedback && (
              <div
                role="status"
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 font-mono text-xs ${
                  status === 'success'
                    ? 'border-[#BEF264]/40 bg-[#BEF264]/10 text-[#BEF264]'
                    : 'border-red-400/40 bg-red-500/10 text-red-300'
                }`}
              >
                {status === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{feedback}</span>
              </div>
            )}

            {/* Submit Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                WIRED TO POST /API/CONTACT
              </span>

              <MagneticButton
                type="submit"
                disabled={status === 'submitting'}
                strength={0.32}
                className="rounded-full bg-[#BEF264] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#09090B] hover:bg-[#d2f988] disabled:opacity-60 transition-colors"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <span>Send Inquiry</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
