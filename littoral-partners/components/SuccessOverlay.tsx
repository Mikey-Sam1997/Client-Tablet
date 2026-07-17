/**
 * Success popup (modal overlay) shown after a form submits successfully.
 *
 * Deliberately simple and robust: a dimmed backdrop + a centered card.
 * Closes on the Done button, the × button, Escape, or a backdrop click.
 * Accent switches gold (service members) / steel (companies) to match
 * whichever form opened it. The inline confirmation behind it means that
 * even if this overlay is dismissed, the "submitted" state still reads
 * clearly — nothing depends on the popup staying open.
 */

'use client';

import { useEffect, useRef } from 'react';

export default function SuccessOverlay({
  title,
  body,
  accent,
  onClose,
}: {
  title: string;
  body: string;
  accent: 'gold' | 'steel';
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const accentText = accent === 'gold' ? 'text-gold' : 'text-steel';
  const accentBorder = accent === 'gold' ? 'border-gold/30' : 'border-steel/30';
  const accentBtn =
    accent === 'gold'
      ? 'bg-gold text-ink hover:shadow-[0_4px_20px_rgb(var(--gold-rgb)/0.35)]'
      : 'bg-steel text-ink hover:shadow-[0_4px_20px_rgb(var(--steel-rgb)/0.4)]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Submission confirmation"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
    >
      <div aria-hidden className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />

      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-[440px] rounded-2xl border ${accentBorder} bg-slate-deep p-9 text-center shadow-[0_20px_60px_rgba(0,0,0,0.6)]`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg text-mute transition hover:bg-white/5 hover:text-bone focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full border ${accentBorder} ${accentText}`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <p
          className={`mt-5 font-display text-2xl font-bold uppercase leading-[1.15] tracking-[0.5px] ${accentText}`}
        >
          {title}
        </p>
        <p className="mt-3 font-serif text-base leading-[1.7] text-bone">
          {body}
        </p>

        <button
          type="button"
          onClick={onClose}
          className={`mt-7 w-full rounded-lg px-8 py-3 font-ui font-semibold uppercase tracking-[0.5px] transition duration-150 hover:-translate-y-px ${accentBtn}`}
        >
          Done
        </button>
      </div>
    </div>
  );
}
