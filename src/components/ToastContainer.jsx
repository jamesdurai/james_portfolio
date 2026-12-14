import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

function ToastItem({ toast, onDismiss }) {
  const itemRef = useRef(null);
  const timerBarRef = useRef(null);
  const duration = toast.duration ?? 4800;

  useEffect(() => {
    const node = itemRef.current;
    const bar = timerBarRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReducedMotion) {
      gsap.fromTo(
        node,
        { y: 24, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }
      );
    }

    if (bar && !prefersReducedMotion) {
      gsap.fromTo(
        bar,
        { scaleX: 1 },
        { scaleX: 0, duration: duration / 1000, ease: 'none' }
      );
    }

    const timeout = window.setTimeout(() => {
      onDismiss(toast.id);
    }, duration);

    return () => window.clearTimeout(timeout);
  }, [duration, onDismiss, toast.id]);

  const isError = toast.type === 'error';

  return (
    <div
      ref={itemRef}
      role="status"
      aria-live="polite"
      className={`pointer-events-auto relative w-80 sm:w-96 overflow-hidden rounded-2xl border bg-[#1E1326]/95 p-4 shadow-[0_20px_50px_rgba(8,3,14,0.65)] backdrop-blur-xl ${
        isError ? 'border-red-400/40' : 'border-[#FB7185]/45'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
            isError
              ? 'bg-red-500/15 text-red-300'
              : 'bg-[#FB7185]/15 text-[#FB7185]'
          }`}
        >
          {isError ? (
            <AlertCircle className="h-4 w-4" />
          ) : (
            <CheckCircle2 className="h-4 w-4" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FDF4FF]">
            {toast.title}
          </div>
          {toast.description && (
            <p className="mt-1 text-xs leading-relaxed text-[#A78BFA]">
              {toast.description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onDismiss(toast.id)}
          aria-label="Dismiss notification"
          data-cursor="pointer"
          className="text-[#A78BFA]/70 hover:text-[#FDF4FF] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-[#F472B6]/15">
        <div
          ref={timerBarRef}
          className={`h-full w-full origin-left ${
            isError ? 'bg-red-400' : 'bg-gradient-to-r from-[#FB7185] to-[#F472B6]'
          }`}
        />
      </div>
    </div>
  );
}

/**
 * ToastContainer
 * Fixed bottom-right stack for animated API success and error notifications.
 */
export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[95] flex flex-col gap-3">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
