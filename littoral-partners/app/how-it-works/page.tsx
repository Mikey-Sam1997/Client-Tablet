/**
 * How It Works page. Walks through the event in detail: who it's for,
 * rolling applications for both sides, how members are selected and
 * taken care of, how companies are vetted and attend, the four-hour
 * event structure (one-hour social + three hours of 20-minute
 * interviews), the interview math, and the two-sided ranked matching.
 */

import type { Metadata } from 'next';
import Link from 'next/link';

import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'How It Works | Littoral Partners',
  description:
    'Rolling, invite-only applications for elite military service members — Navy SEALs, pilots, submariners, and Marines. Ten selected service members and a vetted set of companies per event: a one-hour catered social followed by three hours of 20-minute interviews, matched by ranked preference on both sides.',
};

// The communities this platform serves. Described here so "elite
// military service members" is concrete wherever it appears.
const COMMUNITIES: string[] = [
  'Navy SEALs',
  'Pilots',
  'Submariners',
  'Marines',
];

// Everything handled for the selected member so the night is all focus.
const PROVIDED: string[] = [
  'Transportation to the event for the service member and their spouse',
  'Childcare for the family that night',
  'Catered food and drinks throughout the event',
  'Printed name tags',
  'Transportation home afterward',
];

const MEMBER_STEPS: { n: string; title: string; body: string }[] = [
  {
    n: '01',
    title: 'Apply',
    body: 'Applications for service members are rolling — apply any time. A limited number of service members are selected for each event.',
  },
  {
    n: '02',
    title: 'Get selected & notified',
    body: 'Selected service members are notified with the event date and all the details they need to prepare.',
  },
  {
    n: '03',
    title: 'Build your dream sheet',
    body: 'Ahead of the event you’ll see exactly which companies are attending, and submit a ranked short-list of the ones you most want to interview with.',
  },
  {
    n: '04',
    title: 'Show up and focus',
    body: 'Everything else is handled — travel, childcare, food, name tags. You walk in and go to work.',
  },
];

const COMPANY_STEPS: { n: string; title: string; body: string }[] = [
  {
    n: '01',
    title: 'Apply & get vetted',
    body: 'Company applications are rolling, and every company is vetted before it earns a seat.',
  },
  {
    n: '02',
    title: 'Rank the service members',
    body: 'Before the event you review the attending service members and submit a ranked list of the ones you most want to meet.',
  },
  {
    n: '03',
    title: 'Attend in person',
    body: 'Your representatives join the social and conduct the 20-minute interviews on the day of — face to face, no middleman.',
  },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen">
      {/* Intro */}
      <section className="hero-glow px-6 pb-16 pt-32 sm:pt-36">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.3em] text-gold/80">
            How It Works
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.05] tracking-[1px] text-bone sm:text-6xl">
            One room. One night.
            <span className="text-gold"> Everything handled.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[620px] font-serif text-lg leading-[1.8] text-bone/90">
            Applications are rolling and invite-only. Each event brings together
            ten selected elite military service members and a vetted set of
            companies for a four-hour evening built to do one thing well: put
            the right people in front of each other.
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section-rule px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[900px]">
          <div className="scroll-pop text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-gold">
              Who it&apos;s for
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.5px] text-bone sm:text-4xl">
              Elite military service members
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] font-serif text-base leading-[1.75] text-mute sm:text-lg">
              Littoral Partners is built for the communities that produce the
              nation’s elite military service members — including:
            </p>
          </div>
          <ul className="mx-auto mt-8 flex max-w-[820px] flex-wrap justify-center gap-3">
            {COMMUNITIES.map((c, i) => (
              <li
                key={c}
                className="scroll-pop rounded-full border border-gold/25 bg-gold/[0.06] px-5 py-2.5 font-ui text-sm font-semibold text-bone"
                style={{ ['--pop-delay' as string]: `${i * 70}ms` }}
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The event timeline */}
      <section className="section-rule px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[900px]">
          <div className="scroll-pop text-center">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-gold">
              The evening
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.5px] text-bone sm:text-4xl">
              Four hours, two parts
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="scroll-pop rounded-2xl border border-white/10 bg-slate/40 p-7">
              <p className="font-ui text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">
                Hour 1
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.5px] text-bone">
                The social
              </h3>
              <p className="mt-3 font-serif text-[0.98rem] leading-[1.75] text-mute">
                A one-hour social with catered food and drinks. Service members
                and companies meet and get to know each other in a relaxed
                setting before any formal interview begins — so the
                conversations that follow start warm, not cold.
              </p>
            </div>

            <div className="scroll-pop rounded-2xl border border-white/10 bg-slate/40 p-7">
              <p className="font-ui text-xs font-semibold uppercase tracking-[0.24em] text-gold/80">
                Hours 2–4
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.5px] text-bone">
                The interviews
              </h3>
              <p className="mt-3 font-serif text-[0.98rem] leading-[1.75] text-mute">
                Three hours of focused 20-minute interviews between service
                members and the companies that align with their interests —
                matched ahead of time so every slot counts.
              </p>
            </div>
          </div>

          {/* The math */}
          <div className="scroll-pop mt-6 flex flex-col items-center gap-5 rounded-2xl border border-gold/25 bg-gradient-to-b from-gold/[0.07] to-transparent p-8 text-center sm:flex-row sm:text-left">
            <div className="font-display text-6xl font-bold leading-none tracking-[1px] text-gold">
              7
            </div>
            <div>
              <p className="font-display text-lg font-semibold uppercase tracking-[0.5px] text-bone">
                Interviews per service member and company
              </p>
              <p className="mt-2 font-serif text-[0.98rem] leading-[1.7] text-mute">
                Three hours of focused, pre-matched 20-minute interviews work out
                to about{' '}
                <span className="text-bone">
                  seven for each service member and each company
                </span>{' '}
                in the room, once you build in a short break and the minutes it
                takes to move between tables. Matching keeps every one of those
                slots aimed at someone both sides actually want to meet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For service members */}
      <section className="section-rule px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[980px]">
          <div className="scroll-pop">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-gold">
              For service members
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.5px] text-bone sm:text-4xl">
              Selected, notified, taken care of
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MEMBER_STEPS.map((step, i) => (
              <div
                key={step.n}
                className="scroll-pop rounded-2xl border border-white/10 bg-slate/40 p-6"
                style={{ ['--pop-delay' as string]: `${i * 80}ms` }}
              >
                <span className="font-display text-2xl font-bold tracking-[1px] text-gold/70">
                  {step.n}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold uppercase tracking-[0.5px] text-bone">
                  {step.title}
                </h3>
                <p className="mt-2 font-serif text-[0.92rem] leading-[1.65] text-mute">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div className="scroll-pop mt-6 rounded-2xl border border-gold/20 bg-gradient-to-b from-gold/[0.05] to-transparent p-7">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Handled for you
            </p>
            <p className="mt-2 font-serif text-[0.98rem] leading-[1.7] text-bone/90">
              The night is built so a selected service member can put all their
              effort into the event and nothing else:
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {PROVIDED.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-1 text-gold">
                    ▸
                  </span>
                  <span className="font-serif text-[0.95rem] leading-[1.6] text-bone/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* For companies */}
      <section className="section-rule px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[980px]">
          <div className="scroll-pop">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-steel">
              For companies
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.5px] text-bone sm:text-4xl">
              Vetted, in the room, in person
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {COMPANY_STEPS.map((step, i) => (
              <div
                key={step.n}
                className="scroll-pop rounded-2xl border border-white/10 bg-slate/40 p-6"
                style={{ ['--pop-delay' as string]: `${i * 80}ms` }}
              >
                <span className="font-display text-2xl font-bold tracking-[1px] text-steel/70">
                  {step.n}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold uppercase tracking-[0.5px] text-bone">
                  {step.title}
                </h3>
                <p className="mt-2 font-serif text-[0.92rem] leading-[1.65] text-mute">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The match */}
      <section className="section-rule px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[760px] text-center">
          <div className="scroll-pop">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.26em] text-gold/80">
              The match
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.5px] text-bone sm:text-4xl">
              Both sides rank. We pair.
            </h2>
            <p className="mx-auto mt-6 font-serif text-lg leading-[1.8] text-mute">
              Before the event, service members submit a ranked dream sheet of
              the companies they want to interview with, and companies submit a
              ranked list of the service members they want to meet. We match the
              two
              so both sides get as much of what they asked for as possible — no
              wasted slots, no random speed-dating.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-rule px-6 py-20 text-center">
        <div className="mx-auto max-w-[640px]">
          <p className="font-display text-2xl font-bold uppercase tracking-[0.5px] text-bone">
            Ready to be in the room?
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#apply-operators"
              className="w-full rounded-lg bg-gold px-8 py-4 font-ui text-sm font-semibold uppercase tracking-[1px] text-ink transition hover:-translate-y-px hover:shadow-[0_6px_24px_rgb(var(--gold-rgb)/0.35)] sm:w-auto"
            >
              Apply as a service member
            </Link>
            <Link
              href="/#apply-companies"
              className="w-full rounded-lg bg-steel px-8 py-4 font-ui text-sm font-semibold uppercase tracking-[1px] text-ink transition hover:-translate-y-px hover:shadow-[0_6px_24px_rgb(var(--steel-rgb)/0.4)] sm:w-auto"
            >
              Apply as a company
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
