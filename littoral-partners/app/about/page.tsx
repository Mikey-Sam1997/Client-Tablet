/**
 * About page. Explains the "why": there is no dedicated hiring pipeline
 * for transitioning elite military service members, and this platform
 * exists to fix that — for them and for the companies that want them.
 */

import type { Metadata } from 'next';
import Link from 'next/link';

import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'About | Littoral Partners',
  description:
    'There is no dedicated hiring pipeline for transitioning elite military service members. Littoral Partners exists to help the nation’s finest land in roles where they add tremendous value — and to give companies unprecedented access to that talent.',
};

const MEMBER_POINTS: { title: string; body: string }[] = [
  {
    title: 'Built for the transition',
    body: 'Elite military service members are among the most sought-after people in corporate America. Yet transitioning talent too often gets lost in the standard hiring process — filtered by keyword, buried in an applicant-tracking system, reduced to a résumé that can’t capture what they’ve actually led and done.',
  },
  {
    title: 'A finish line worthy of the start',
    body: 'This platform exists to help the nation’s finest land in roles where they’ll add tremendous value and succeed — not just get a job, but the right one. We put them in the same room as companies who already know what they’re looking at.',
  },
];

const COMPANY_POINTS: { title: string; body: string }[] = [
  {
    title: 'Access that exists nowhere else',
    body: 'Hiring elite military talent is one of the highest-ROI decisions a company can make — leadership, judgment, discipline, and mission-focus from day one. Littoral Partners gives you unprecedented, direct access to that caliber of talent, vetted and in person.',
  },
  {
    title: 'The right people, not more résumés',
    body: 'You don’t need another stack of applications. You need a short list of exceptional people and time to actually talk to them. That is the entire design of this platform.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Intro */}
      <section className="hero-glow px-6 pb-16 pt-32 sm:pt-36">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.3em] text-gold/80">
            About Littoral Partners
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.05] tracking-[1px] text-bone sm:text-6xl">
            There is no pipeline for the nation&apos;s finest.
            <span className="text-gold"> So we built one.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[620px] font-serif text-lg leading-[1.8] text-bone/90">
            No dedicated hiring pipeline exists for transitioning elite military
            service members. The most capable people this country produces leave
            the service and step into a process that was never designed for
            them. Littoral Partners is our answer to that — a direct bridge
            between elite military talent and the companies that need them.
          </p>
        </div>
      </section>

      {/* For service members */}
      <section className="section-rule px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[900px]">
          <div className="scroll-pop">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-gold">
              For the service member
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.5px] text-bone sm:text-4xl">
              The most qualified, too often overlooked
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {MEMBER_POINTS.map((p, i) => (
              <div
                key={p.title}
                className="scroll-pop rounded-2xl border border-gold/20 bg-gradient-to-b from-gold/[0.06] to-transparent p-7"
                style={{ ['--pop-delay' as string]: `${i * 90}ms` }}
              >
                <h3 className="font-display text-xl font-semibold uppercase tracking-[0.5px] text-gold">
                  {p.title}
                </h3>
                <p className="mt-3 font-serif text-[0.98rem] leading-[1.75] text-bone/90">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For companies */}
      <section className="section-rule px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[900px]">
          <div className="scroll-pop">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-steel">
              For the company
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.5px] text-bone sm:text-4xl">
              The highest-ROI hire you can make
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {COMPANY_POINTS.map((p, i) => (
              <div
                key={p.title}
                className="scroll-pop rounded-2xl border border-steel/20 bg-gradient-to-b from-steel/[0.07] to-transparent p-7"
                style={{ ['--pop-delay' as string]: `${i * 90}ms` }}
              >
                <h3 className="font-display text-xl font-semibold uppercase tracking-[0.5px] text-steel">
                  {p.title}
                </h3>
                <p className="mt-3 font-serif text-[0.98rem] leading-[1.75] text-bone/90">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Close / CTA */}
      <section className="section-rule px-6 py-20 text-center">
        <div className="mx-auto max-w-[640px]">
          <p className="font-serif text-xl italic leading-[1.7] text-gold/90 sm:text-2xl">
            Simplify the transition. Reward the service. Deliver the talent.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#apply"
              className="w-full rounded-lg bg-gold px-8 py-4 font-ui text-sm font-semibold uppercase tracking-[1px] text-ink transition hover:-translate-y-px hover:shadow-[0_6px_24px_rgb(var(--gold-rgb)/0.35)] sm:w-auto"
            >
              Apply
            </Link>
            <Link
              href="/how-it-works"
              className="w-full rounded-lg border border-white/15 px-8 py-4 font-ui text-sm font-semibold uppercase tracking-[1px] text-bone transition hover:-translate-y-px hover:border-gold/60 hover:text-gold sm:w-auto"
            >
              See how it works
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
