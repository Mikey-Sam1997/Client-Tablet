/**
 * Hero — first screen. A full-bleed HALO photograph (with a scrim) sits
 * behind the condensed wordmark, positioning line, and the two primary
 * CTAs that deep-link into the apply section's two tabs, over a radial
 * glow + faint tactical grid.
 */

import ShareButton from '@/components/ShareButton';

export default function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden">
      {/* Full-bleed HALO photograph + scrim behind the content. */}
      <div aria-hidden className="hero-photo-layer pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-photo-scrim pointer-events-none absolute inset-0" />
      <div aria-hidden className="grid-veil pointer-events-none absolute inset-0 opacity-40" />

      {/* Mobile is top-aligned with a fixed pt so the mark/title cluster
          lands deterministically on the photo band (centering overflow
          made the position unstable); desktop keeps vertical centering. */}
      <div className="relative z-10 mx-auto flex min-h-[92vh] w-full max-w-[860px] flex-col items-center justify-start px-6 pb-24 pt-16 text-center sm:justify-center sm:pt-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/lp-mark.png"
          alt="Littoral Partners"
          className="motion-rise mx-auto mb-4 h-11 w-auto sm:mb-6 sm:h-14"
        />

        <p className="motion-rise motion-delay-1 hidden font-ui text-xs font-semibold uppercase tracking-[0.34em] text-gold/80 sm:block">
          Elite Military · Talent Acquisition
        </p>

        <h1 className="motion-word mt-4 font-display text-4xl font-bold uppercase leading-[0.98] tracking-[2px] text-bone sm:mt-6 sm:text-6xl md:text-7xl">
          Littoral <span className="text-gold">Partners</span>
        </h1>

        <p className="motion-rise motion-delay-2 mx-auto mt-7 flex items-center justify-center gap-3 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-gold sm:text-xs">
          <span aria-hidden className="h-px w-6 bg-gold/50 sm:w-10" />
          A talent acquisition firm for the nation&apos;s elite military talent
          <span aria-hidden className="h-px w-6 bg-gold/50 sm:w-10" />
        </p>

        <p className="motion-rise motion-delay-3 mx-auto mt-10 max-w-[620px] font-serif text-lg leading-[1.75] text-bone/90 sm:mt-8 sm:text-xl">
          Littoral Partners is a boutique firm that places transitioning elite
          military talent with industry-leading companies. Our method is
          different — curated, invite-only events where vetted candidates and
          the companies that want them meet face to face.
        </p>

        <div className="motion-rise motion-delay-4 mt-11 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          {/* Native anchors (not next/link) so a same-page hash click fires
              `hashchange`, which is what ApplySection listens to switch tabs. */}
          <a
            href="#apply-operators"
            className="w-full rounded-lg bg-gold px-8 py-4 font-ui text-sm font-semibold uppercase tracking-[1px] text-ink transition hover:-translate-y-px hover:shadow-[0_6px_24px_rgb(var(--gold-rgb)/0.35)] sm:w-auto"
          >
            Apply as a service member
          </a>
          <a
            href="#apply-companies"
            className="w-full rounded-lg bg-steel px-8 py-4 font-ui text-sm font-semibold uppercase tracking-[1px] text-ink transition hover:-translate-y-px hover:shadow-[0_6px_24px_rgb(var(--steel-rgb)/0.4)] sm:w-auto"
          >
            Apply as a company
          </a>
        </div>

        <div className="motion-rise motion-delay-5 mt-5">
          <ShareButton
            label="Share"
            className="inline-flex items-center gap-2 rounded-lg border border-gold/45 bg-gold/[0.06] px-6 py-3 font-ui text-sm font-semibold uppercase tracking-[0.5px] text-gold transition hover:-translate-y-px hover:border-gold hover:bg-gold/10"
          />
        </div>
      </div>
    </section>
  );
}
