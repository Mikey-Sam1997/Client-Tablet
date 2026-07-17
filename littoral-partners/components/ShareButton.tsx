/**
 * Share button (client component).
 *
 * Mobile → the native share sheet (navigator.share), which lets the user
 * fire the site off as a text/message in one tap.
 * Desktop (or anywhere without native share) → a prefilled email via a
 * mailto: link.
 *
 * The device decision is made at click time (not render) so there's no
 * SSR/hydration mismatch. Cancelling the native sheet is a no-op — it
 * does NOT fall through to email.
 */

'use client';

import { useState } from 'react';

const SHARE_TITLE = 'Littoral Partners';
const SHARE_TEXT =
  'Littoral Partners places transitioning elite military talent with industry-leading companies through curated, invite-only hiring events. Take a look:';

export default function ShareButton({
  className = '',
  label = 'Share',
}: {
  className?: string;
  label?: string;
}) {
  const [emailing, setEmailing] = useState(false);

  const handleShare = async () => {
    const url = window.location.origin;
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(
      navigator.userAgent,
    );

    // Mobile → native share sheet (text, messaging apps, etc.).
    if (isMobile && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url });
        return;
      } catch (err) {
        // User dismissed the sheet — don't pop open email behind it.
        if ((err as Error)?.name === 'AbortError') return;
        // Any other failure falls through to the email path below.
      }
    }

    // Desktop (or native share unavailable) → prefilled email.
    const subject = encodeURIComponent('You should see Littoral Partners');
    const body = encodeURIComponent(`${SHARE_TEXT}\n\n${url}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setEmailing(true);
    window.setTimeout(() => setEmailing(false), 2500);
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Share Littoral Partners"
      className={className}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
        <path d="M16 6l-4-4-4 4" />
        <path d="M12 2v13" />
      </svg>
      <span>{emailing ? 'Opening email…' : label}</span>
    </button>
  );
}
