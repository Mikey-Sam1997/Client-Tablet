/**
 * Scroll-reveal driver.
 *
 * Adds `.is-visible` to any `.scroll-pop` element once it scrolls into
 * view, which triggers the CSS transition defined in globals.css. Runs
 * once per element (unobserve after reveal) so re-scrolling doesn't
 * replay. Renders nothing.
 *
 * This component lives in the root layout, which STAYS MOUNTED across
 * client-side navigations. Without re-running on route changes, the
 * observer set up on the first load would never pick up a new page's
 * `.scroll-pop` elements — they'd stay at opacity:0 until a full reload.
 * Keying the effect to the pathname fixes that: every navigation tears
 * down the old observer and re-observes the new page's elements.
 */

'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>('.scroll-pop'),
    );
    if (els.length === 0) return;

    // Respect reduced-motion: reveal everything immediately.
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
