import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import MagneticButton from './MagneticButton';
import {
  BUDGET_TIERS,
  PROJECT_TYPES,
  useContactForm,
} from '../hooks/useContactForm';
import { IS_LOCAL_JSON_MODE } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

/**
 * ContactSection
 * Animated editorial inquiry form wired to Express + MongoDB + Nodemailer via POST /api/contact.
 */
export default function ContactSection({ onNotify }) {
  const sectionRef = useRef(null);
  const { formState, updateField, status, feedback, handleSubmit } =
    useContactForm({ onNotify });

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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#120B18] px-6 py-28 sm:px-10 md:px-16 md:py-36 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-14">
        {/* Left column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div className="contact-reveal">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FB7185]">
              04 // NEW BUSINESS BRIEF
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#FDF4FF]">
              LET&apos;S BUILD
              <br />
              SOMETHING
              <br />
              <span className="text-[#FB7185]">KINETIC.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#A78BFA]">
              Our team is currently booking select Q2/Q3 engagements for
              flagship product launches, full-stack web platforms, and bespoke
              motion engineering.
            </p>
          </div>

          <div className="contact-reveal space-y-4 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#A78BFA]">
            <div className="flex items-center justify-between">
              <span className="text-[#A78BFA]/70">NEW BUSINESS</span>
              <a
                href="mailto:hello@jddigital.agency"
                data-cursor="pointer"
                className="text-[#FDF4FF] hover:text-[#FB7185] transition-colors"
              >
                hello@jddigital.agency
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#A78BFA]/70">STUDIO HOURS</span>
              <span className="text-[#FDF4FF]">IST / GLOBAL REMOTE</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#A78BFA]/70">RESPONSE SLA</span>
              <span className="text-[#F472B6]">&lt; 24 HOURS</span>
            </div>
          </div>
        </div>

        {/* Right column: Animated Form */}
        <div className="lg:col-span-7 contact-reveal">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[var(--border-subtle)] bg-[#1E1326] p-6 sm:p-10 space-y-8 shadow-2xl"
          >
            {/* Scope selector */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] mb-3">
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
                      onClick={() => updateField('projectType', type)}
                      className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                        active
                          ? 'bg-gradient-to-r from-[#FB7185] to-[#F472B6] text-[#120B18] font-semibold'
                          : 'border border-[var(--border-subtle)] bg-[#120B18]/45 text-[#FDF4FF]/80 hover:border-[#F472B6]/45 hover:text-[#FDF4FF]'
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
              <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] mb-3">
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
                      onClick={() => updateField('budget', tier)}
                      className={`rounded-xl px-3 py-2.5 font-mono text-xs transition-all ${
                        active
                          ? 'border border-[#FB7185] bg-[#FB7185]/15 text-[#FB7185] font-semibold'
                          : 'border border-[var(--border-subtle)] bg-[#120B18]/45 text-[#A78BFA] hover:border-[#F472B6]/45 hover:text-[#FDF4FF]'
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
                  className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] mb-2"
                >
                  03 // YOUR NAME &amp; COMPANY
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Elena Rostova — Acme Labs"
                  value={formState.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="w-full border-b border-[#F472B6]/25 bg-transparent py-3 text-base text-[#FDF4FF] placeholder:text-[#A78BFA]/45 focus:border-[#FB7185] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] mb-2"
                >
                  04 // WORK EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="elena@acmelabs.io"
                  value={formState.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full border-b border-[#F472B6]/25 bg-transparent py-3 text-base text-[#FDF4FF] placeholder:text-[#A78BFA]/45 focus:border-[#FB7185] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] mb-2"
              >
                05 // PROJECT BRIEF &amp; TIMELINE
              </label>
              <textarea
                id="contact-message"
                required
                minLength={10}
                rows={4}
                placeholder="Tell our team about your product, launch window, and desired brand experience..."
                value={formState.message}
                onChange={(e) => updateField('message', e.target.value)}
                className="w-full resize-none border-b border-[#F472B6]/25 bg-transparent py-3 text-base text-[#FDF4FF] placeholder:text-[#A78BFA]/45 focus:border-[#FB7185] focus:outline-none transition-colors"
              />
            </div>

            {/* Inline Status Feedback */}
            {status !== 'idle' && feedback && (
              <div
                role="status"
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 font-mono text-xs ${
                  status === 'success'
                    ? 'border-[#FB7185]/45 bg-[#FB7185]/10 text-[#FB7185]'
                    : 'border-red-400/40 bg-red-500/10 text-red-300'
                }`}
              >
                {status === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{feedback}</span>
              </div>
            )}

            {/* Submit Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A78BFA]/70">
                {IS_LOCAL_JSON_MODE
                  ? 'LOCAL JSON STORAGE // FRONTEND MODE'
                  : 'MONGODB + NODEMAILER // POST /API/CONTACT'}
              </span>

              <MagneticButton
                type="submit"
                disabled={status === 'submitting'}
                strength={0.32}
                className="rounded-full bg-gradient-to-r from-[#FB7185] to-[#F472B6] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#120B18] hover:brightness-110 disabled:opacity-60 transition-all shadow-[0_0_28px_rgba(251,113,133,0.28)]"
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
