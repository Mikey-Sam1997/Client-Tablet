/**
 * How-it-works + value section.
 *
 * Three blocks:
 *   1. The event format (the balanced 1:1 room that justifies the model).
 *   2. A three-step process, from application to placement.
 *   3. Two value columns — one per audience — so each visitor sees the
 *      pitch aimed at them before they scroll into the apply section.
 */

const STEPS: { n: string; title: string; body: string; tooltip?: string }[] = [
  {
    n: '01',
    title: 'We source & vet',
    body: 'We source transitioning elite military talent and personally vet every candidate — no open registration, no noise.',
  },
  {
    n: '02',
    title: 'Concierge Matching',
    body: 'Our team reviews employer and candidate preferences before every event, then builds a customized interview schedule designed to connect the right people.',
    tooltip:
      'Matching isn’t limited to the event. Even candidates who never attend stay in our talent catalog — the moment a company’s opening fits their background, we make the introduction. No event required.',
  },
  {
    n: '03',
    title: 'You meet in person',
    body: 'At a focused, invite-only event, companies sit down with their matched candidates over 20-minute interviews — the first real conversation, and the start of the hiring process from there.',
  },
];

const OPERATOR_POINTS: string[] = [
  'Always free — and the evening is fully hosted, from travel to childcare to food.',
  'Meet vetted, industry-leading companies — across defense tech, finance, energy, and beyond — that come specifically to hire people like you.',
  'No résumé black hole — these employers know the value of your service, and they meet you in person, not through an applicant-tracking system.',
  'Rank your top companies, and we match you to the ones hiring for the roles you’re actually targeting.',
];

const COMPANY_POINTS: string[] = [
  'Direct access to a talent pool with no other hiring pipeline — sourced and screened for you.',
  'Every candidate is pre-matched to your open roles, so you only spend time on real fits.',
  'Meet candidates face to face over one focused evening and hire with conviction.',
  'Proven leaders who perform under pressure — disciplined, adaptable, quick to learn complex new domains, and trusted to build high-performing teams from day one.',
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-rule px-6 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1040px]">
        {/* Format headline */}
        <div className="scroll-pop mx-auto max-w-[680px] text-center">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.28em] text-gold/80">
            How we place talent
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[1px] text-bone sm:text-5xl">
            We place. We don&apos;t post.
          </h2>
          <p className="mx-auto mt-5 font-serif text-base leading-[1.75] text-mute sm:text-lg">
            We&apos;re not a job board or a career fair. We source and vet
            transitioning elite military talent, match them to your open roles,
            and put you in the same room to hire — one focused, invite-only
            event at a time.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              className="scroll-pop rounded-2xl border border-white/10 bg-slate/40 p-7"
              style={{ ['--pop-delay' as string]: `${i * 90}ms` }}
            >
              <span className="font-display text-2xl font-bold tracking-[1px] text-gold/70">
                {step.n}
              </span>
              <div className="group relative mt-3 flex items-center gap-1.5">
                <h3 className="font-display text-xl font-semibold uppercase tracking-[0.5px] text-bone">
                  {step.title}
                </h3>
                {step.tooltip && (
                  <>
                    <button
                      type="button"
                      aria-label={`More about: ${step.title}`}
                      className="grid h-4 w-4 shrink-0 place-items-center border border-mute/50 text-[10px] font-bold leading-none text-mute transition group-hover:border-gold group-hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/60"
                    >
                      i
                    </button>
                    {/* Anchored to the title row (full width) + top-full so it
                        can never run off a narrow screen. */}
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute inset-x-0 top-full z-30 mt-2 border border-white/10 bg-slate-deep p-3 text-left font-ui text-xs font-normal normal-case leading-relaxed text-bone opacity-0 shadow-[0_8px_30px_rgba(0,0,0,0.55)] transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
                    >
                      {step.tooltip}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-3 font-serif text-[0.95rem] leading-[1.7] text-mute">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* Two value columns */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="scroll-pop rounded-2xl border border-gold/25 bg-gradient-to-b from-gold/[0.06] to-transparent p-8">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              For service members
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.5px] text-bone">
              Your next mission, on your terms
            </h3>
            <ul className="mt-6 space-y-3">
              {OPERATOR_POINTS.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden className="mt-1 text-gold">
                    ▸
                  </span>
                  <span className="font-serif text-[0.95rem] leading-[1.65] text-bone/90">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="scroll-pop rounded-2xl border border-steel/25 bg-gradient-to-b from-steel/[0.07] to-transparent p-8">
            <p className="font-ui text-xs font-semibold uppercase tracking-[0.24em] text-steel">
              For companies
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.5px] text-bone">
              Hire from a vetted pipeline
            </h3>
            <ul className="mt-6 space-y-3">
              {COMPANY_POINTS.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden className="mt-1 text-steel">
                    ▸
                  </span>
                  <span className="font-serif text-[0.95rem] leading-[1.65] text-bone/90">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
