/**
 * Footer — wordmark, one-line positioning, a share button, and a quiet
 * legal/contact row. Renders on every page. The contact address is a
 * placeholder to swap for the real inbox.
 */

import ShareButton from '@/components/ShareButton';

export default function Footer() {
  return (
    <footer className="section-rule px-6 py-14">
      <div className="mx-auto flex w-full max-w-[1040px] flex-col items-center gap-4 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/lp-mark.png" alt="" className="mb-1 h-11 w-auto" />
        <p className="font-display text-2xl font-bold uppercase tracking-[2px] text-bone">
          Littoral <span className="text-gold">Partners</span>
        </p>
        <p className="max-w-[440px] font-serif text-sm leading-[1.7] text-mute">
          Connecting elite military talent with the companies that want them.
          Built on reputation, run by referral.
        </p>

        <ShareButton
          label="Share Littoral Partners"
          className="mt-1 inline-flex items-center gap-2 rounded-lg border border-gold/40 px-6 py-3 font-ui text-xs font-semibold uppercase tracking-[1px] text-gold transition hover:-translate-y-px hover:border-gold hover:bg-gold/10"
        />
        <a
          href="mailto:contact@littoralpartners.co"
          className="font-ui text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold"
        >
          contact@littoralpartners.co
        </a>
        <p className="mt-2 font-ui text-xs text-mute/70">
          © {2026} Littoral Partners. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
