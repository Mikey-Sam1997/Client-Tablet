/**
 * Site header (client component).
 *
 * A transparent, fixed bar carrying a discrete wordmark (left, links
 * home) and a small menu icon (top right) that opens a dropdown to the
 * About and How It Works pages, plus Home and Apply. The bar itself is
 * pointer-events-none so it never intercepts clicks over the hero; only
 * the wordmark and menu button are interactive.
 *
 * The dropdown closes on outside click, Escape, or selecting an item.
 */

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const LINKS: { href: string; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/#apply', label: 'Apply' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-none mx-auto flex max-w-[1100px] items-center justify-between px-6 py-2 sm:py-4">
        <Link
          href="/"
          className="group pointer-events-auto flex items-center gap-2.5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/lp-mark.png" alt="" className="h-6 w-auto sm:h-7" />
          <span className="font-display text-lg font-bold uppercase tracking-[2px] text-bone transition group-hover:text-gold">
            Littoral <span className="text-gold">Partners</span>
          </span>
        </Link>

        <div
          ref={containerRef}
          className="pointer-events-auto relative -mr-2 -mt-2 sm:m-0"
        >
          <button
            type="button"
            aria-label="Menu"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-ink/50 text-bone backdrop-blur-sm transition hover:border-gold/60 hover:text-gold"
          >
            {open ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>

          {open && (
            <nav
              role="menu"
              className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-slate-deep/95 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-md"
            >
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2.5 font-ui text-sm font-semibold text-bone transition hover:bg-white/5 hover:text-gold"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
