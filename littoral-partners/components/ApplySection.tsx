/**
 * Apply section — the two-door application area (client component).
 *
 * A single toggle switches between the operator (candidate) form and
 * the company form so the page has one clear "apply" destination
 * instead of two competing forms stacked on top of each other. The
 * hero CTAs deep-link via hash (#apply-operators / #apply-companies);
 * this component reads the hash on mount and on hashchange to open the
 * matching tab, then scrolls the section into view.
 */

'use client';

import { useEffect, useState } from 'react';

import CandidateForm from '@/components/CandidateForm';
import CompanyForm from '@/components/CompanyForm';

type Tab = 'operators' | 'companies';

export default function ApplySection() {
  const [tab, setTab] = useState<Tab>('operators');

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      if (hash === '#apply-companies') setTab('companies');
      else if (hash === '#apply-operators') setTab('operators');
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const isOperators = tab === 'operators';

  return (
    <section id="apply" className="relative px-6 py-20 sm:py-28">
      {/* Hash scroll anchors for the hero CTAs. */}
      <span id="apply-operators" className="absolute -top-24" aria-hidden />
      <span id="apply-companies" className="absolute -top-24" aria-hidden />

      <div className="mx-auto w-full max-w-[720px]">
        <div className="scroll-pop text-center">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.28em] text-gold/80">
            Work with us
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-[1px] text-bone sm:text-5xl">
            Two doors, one room
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] font-serif text-base leading-[1.75] text-mute sm:text-lg">
            Service members join our talent pipeline — always free. Companies
            hire from it. Every application is personally reviewed.
          </p>
        </div>

        {/* Toggle */}
        <div
          role="tablist"
          aria-label="Application type"
          className="scroll-pop mx-auto mt-10 grid max-w-[440px] grid-cols-2 gap-2 rounded-xl border border-white/10 bg-slate/40 p-1.5"
        >
          <button
            role="tab"
            aria-selected={isOperators}
            onClick={() => setTab('operators')}
            className={`rounded-lg px-4 py-3 font-ui text-sm font-semibold uppercase tracking-[0.5px] transition ${
              isOperators
                ? 'bg-gold text-ink shadow-[0_2px_14px_rgb(var(--gold-rgb)/0.3)]'
                : 'text-mute hover:text-bone'
            }`}
          >
            I&apos;m a service member
          </button>
          <button
            role="tab"
            aria-selected={!isOperators}
            onClick={() => setTab('companies')}
            className={`rounded-lg px-4 py-3 font-ui text-sm font-semibold uppercase tracking-[0.5px] transition ${
              !isOperators
                ? 'bg-steel text-ink shadow-[0_2px_14px_rgb(var(--steel-rgb)/0.3)]'
                : 'text-mute hover:text-bone'
            }`}
          >
            We&apos;re hiring
          </button>
        </div>

        <div className="scroll-pop mt-8">
          {isOperators ? <CandidateForm /> : <CompanyForm />}
        </div>
      </div>
    </section>
  );
}
