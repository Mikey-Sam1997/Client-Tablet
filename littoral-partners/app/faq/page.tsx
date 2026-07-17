/**
 * FAQ page. A first pass at likely questions, grouped for the two
 * audiences plus general. Uses native <details>/<summary> accordions so
 * it needs no client JS. Copy is intentionally easy to edit — treat it
 * as a starting point.
 */

import type { Metadata } from 'next';
import Link from 'next/link';

import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'FAQ | Littoral Partners',
  description:
    'Frequently asked questions about Littoral Partners — who it’s for, how events work, what it costs, and how matching works for service members and companies.',
};

type QA = { q: string; a: string };
type Group = { heading: string; accent: 'gold' | 'steel'; items: QA[] };

const GROUPS: Group[] = [
  {
    heading: 'General',
    accent: 'gold',
    items: [
      {
        q: 'What is Littoral Partners?',
        a: 'Littoral Partners is a boutique firm that places transitioning elite military talent with industry-leading companies. Our method is curated, invite-only hiring events where vetted candidates and the companies that want them meet face to face — and even if you never attend an event, we keep your profile in our talent catalog and reach out the moment a company matches your background.',
      },
      {
        q: 'Who is it for?',
        a: 'Elite military service members — Navy SEALs, pilots, submariners, and Marines — and the companies that want to hire them.',
      },
      {
        q: 'Where are events held?',
        a: 'We’re launching with a San Diego pilot, with Virginia Beach and additional cities to follow. If you can’t attend in person, a Remote option keeps you in the pipeline for matching.',
      },
      {
        q: 'Is it really invite-only?',
        a: 'Yes. Applications are rolling and open to everyone, but seats are limited and every applicant is personally reviewed. Selected service members are notified ahead of each event.',
      },
    ],
  },
  {
    heading: 'For service members',
    accent: 'gold',
    items: [
      {
        q: 'How much does it cost me?',
        a: 'Nothing. Attendance is always free for service members — and the night of the event, travel, childcare, food, and name tags are all handled.',
      },
      {
        q: 'How are service members selected?',
        a: 'A limited number of service members are selected for each event. We review every application personally and notify those selected with the event date and details.',
      },
      {
        q: 'What if I’m not a Navy SEAL, pilot, submariner, or Marine?',
        a: 'Apply anyway. Those communities are our focus, but exceptions to policy do exist — we consider every application, so if you believe you’re a fit, submit yours and we’ll review it personally.',
      },
      {
        q: 'What if I’m a veteran already working in corporate but want to change jobs?',
        a: 'You’re welcome here. This isn’t only for those actively separating — veterans already in the civilian workforce who want to pivot careers or land a new position are a great fit too. If you’re ready for your next move, apply.',
      },
      {
        q: 'I’ve already transitioned and I’m looking for my next role — can I still use Littoral Partners?',
        a: 'Absolutely. You don’t have to be actively separating to work with us. Apply and select “Already transitioned” on the transition-timeline question — we’ll ask how soon you’re looking to land a role, then match you with companies hiring for what you want. Attend an event in San Diego or Virginia Beach in person, or choose Remote if you can’t make it.',
      },
      {
        q: 'How does matching work?',
        a: 'Before the event, you submit a ranked dream sheet of the companies you most want to interview with, and companies rank the service members they want to meet. We pair the two so your interview slots go to the companies you actually care about.',
      },
      {
        q: 'How many interviews will I get?',
        a: 'About seven. The evening is a one-hour social followed by three hours of 20-minute interviews — roughly seven once you account for a short break and the time to move between tables — matched ahead of time to the companies you most want to meet.',
      },
      {
        q: 'Do I need to submit a resume?',
        a: 'Yes — a PDF, DOC, or DOCX upload is part of the application. It anchors your profile and helps companies come to the table already knowing your background.',
      },
      {
        q: 'What if I can’t make it to an event in person?',
        a: 'Choose Remote on your application. Remote is simply for anyone who can’t attend an in-person event in San Diego or Virginia Beach — it has nothing to do with whether you’ve transitioned yet. If you have already transitioned, you’re still welcome to attend in person. Either way, your profile stays in our talent catalog and gets matched with companies looking to hire service members like you.',
      },
    ],
  },
  {
    heading: 'For companies',
    accent: 'steel',
    items: [
      {
        q: 'How does a company take part?',
        a: 'Apply through the “We’re hiring” form. Company applications are rolling, and every company is vetted before it earns a seat. Your representatives then attend in person for the social and the interviews.',
      },
      {
        q: 'What does it cost a company?',
        a: 'Companies pay a fee to attend an event, plus a placement fee only when they actually hire a service member. We share the specifics with qualified companies during the application process.',
      },
      {
        q: 'How does matching work?',
        a: 'Before the event, you submit a ranked list of the service members you want to meet, and they rank the companies they want to interview with. We pair the two so both sides get as much of what they asked for as possible.',
      },
      {
        q: 'Can we take part remotely?',
        a: 'Yes. Select Remote and we’ll notify you when service members who fit your profile become available, and connect you to place them.',
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <main className="min-h-screen">
      <section className="hero-glow px-6 pb-12 pt-32 sm:pt-36">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.3em] text-gold/80">
            FAQ
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.05] tracking-[1px] text-bone sm:text-6xl">
            Questions, <span className="text-gold">answered</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[560px] font-serif text-lg leading-[1.8] text-bone/90">
            The essentials for service members and companies. Don’t see yours?
            Reach out and we’ll answer it directly.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-[760px]">
          {GROUPS.map((group) => (
            <div key={group.heading} className="scroll-pop mb-12">
              <h2
                className={`mb-4 font-ui text-xs font-semibold uppercase tracking-[0.26em] ${
                  group.accent === 'gold' ? 'text-gold' : 'text-steel'
                }`}
              >
                {group.heading}
              </h2>
              <div className="rounded-2xl border border-white/10 bg-slate/40 px-5 sm:px-7">
                {group.items.map((item) => (
                  <details
                    key={item.q}
                    className="group border-b border-white/10 last:border-b-0"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-ui text-base font-semibold text-bone transition hover:text-gold [&::-webkit-details-marker]:hidden">
                      <span>{item.q}</span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                        className={`shrink-0 transition-transform duration-200 group-open:rotate-180 ${
                          group.accent === 'gold' ? 'text-gold' : 'text-steel'
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </summary>
                    <p className="pb-5 pr-6 font-serif text-[0.98rem] leading-[1.75] text-mute">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div className="scroll-pop mt-4 flex items-center justify-center text-center">
            <Link
              href="/#apply"
              className="w-full rounded-lg bg-gold px-8 py-4 font-ui text-sm font-semibold uppercase tracking-[1px] text-ink transition hover:-translate-y-px hover:shadow-[0_6px_24px_rgb(var(--gold-rgb)/0.35)] sm:w-auto"
            >
              Apply
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
