/**
 * Company application form (client component).
 *
 * For employers who want a seat at an event. Required: company name,
 * contact name, work email, preferred region. Everything else qualifies
 * the lead (roles hiring, volume, size, industry). No payment here —
 * the attendance fee + placement fee are handled off-platform after the
 * firm qualifies and invites the company.
 */

'use client';

import { useState, useTransition } from 'react';

import { submitCompany } from '@/app/actions/submit-company';
import { FormField, fieldClasses } from '@/components/FormField';
import SuccessOverlay from '@/components/SuccessOverlay';
import {
  EVENT_REGION_VALUES,
  COMPANY_SIZE_VALUES,
  HIRING_VOLUME_VALUES,
} from '@/lib/validation';
import { firstEmptyRequired } from '@/lib/form-utils';

const REMOTE_TOOLTIP =
  "San Diego and Virginia Beach are in-person events. Choose Remote if you can't attend — you'll be notified when service members who fit your profile and want to work at a company like yours become available, and we'll connect you to place them.";

const cls = fieldClasses('steel');

export default function CompanyForm() {
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const SUCCESS_TITLE = 'Thank you for applying.';
  const SUCCESS_BODY = "We'll reach out to you shortly.";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const form = event.currentTarget;

    // Fail gracefully on missing required fields — one clear message,
    // focus the offending field, no wasted server round-trip.
    const missing = firstEmptyRequired(form);
    if (missing) {
      setFormError('You must fill out all required sections.');
      missing.focus();
      return;
    }

    const formData = new FormData(form);

    const email = String(formData.get('email') ?? '').trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFieldErrors({ email: 'Please enter a valid work email address.' });
      return;
    }

    startTransition(async () => {
      try {
        const result = await submitCompany(formData);
        if (result.ok) {
          setSubmitted(true);
          setOverlayOpen(true);
          return;
        }
        if (result.field) {
          setFieldErrors({ [result.field]: result.error });
        } else {
          setFormError(result.error);
        }
      } catch {
        setFormError(
          'Something went wrong on our end. Please try again in a moment.',
        );
      }
    });
  };

  if (submitted) {
    return (
      <>
        <div className="rounded-2xl border border-steel/30 bg-slate/60 p-10 text-center shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <p className="font-display text-3xl font-bold uppercase tracking-[1px] text-steel">
            {SUCCESS_TITLE}
          </p>
          <p className="mt-4 font-serif text-base leading-[1.7] text-bone">
            {SUCCESS_BODY}
          </p>
          <p className="mt-4 font-ui text-sm italic leading-[1.6] text-mute">
            We keep every event tightly balanced, so you get real time with the
            candidates matched to you.
          </p>
        </div>
        {overlayOpen && (
          <SuccessOverlay
            title={SUCCESS_TITLE}
            body={SUCCESS_BODY}
            accent="steel"
            onClose={() => setOverlayOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-steel/15 bg-slate/50 p-7 sm:p-9"
    >
      {/* Honeypot. Offscreen in CSS. Distinct from the real company
          website field (`companyUrl`) below. */}
      <div aria-hidden="true" className="honeypot">
        <label>
          Website (leave blank)
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <FormField
        id="co-companyName"
        label="Company name"
        accent="steel"
        error={fieldErrors.companyName}
        required
      >
        <input
          id="co-companyName"
          name="companyName"
          type="text"
          required
          maxLength={120}
          autoComplete="organization"
          className={cls.input}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="co-firstName"
          label="Your first name"
          accent="steel"
          error={fieldErrors.contactFirstName}
          required
        >
          <input
            id="co-firstName"
            name="contactFirstName"
            type="text"
            required
            maxLength={80}
            autoComplete="given-name"
            className={cls.input}
          />
        </FormField>

        <FormField
          id="co-lastName"
          label="Your last name"
          accent="steel"
          error={fieldErrors.contactLastName}
          required
        >
          <input
            id="co-lastName"
            name="contactLastName"
            type="text"
            required
            maxLength={80}
            autoComplete="family-name"
            className={cls.input}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="co-email"
          label="Work email"
          accent="steel"
          error={fieldErrors.email}
          required
        >
          <input
            id="co-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={cls.input}
          />
        </FormField>

        <FormField
          id="co-jobTitle"
          label="Your title"
          accent="steel"
          error={fieldErrors.jobTitle}
          required
        >
          <input
            id="co-jobTitle"
            name="jobTitle"
            type="text"
            required
            maxLength={120}
            autoComplete="organization-title"
            placeholder="e.g. Head of Talent"
            className={cls.input}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="co-url"
          label="Company website"
          accent="steel"
          error={fieldErrors.companyUrl}
        >
          <input
            id="co-url"
            name="companyUrl"
            type="url"
            maxLength={300}
            placeholder="https://…"
            className={cls.input}
          />
        </FormField>

        <FormField
          id="co-size"
          label="Company size"
          accent="steel"
          error={fieldErrors.companySize}
          required
        >
          <select
            id="co-size"
            name="companySize"
            required
            defaultValue=""
            className={cls.select}
          >
            <option value="" disabled>
              Select company size
            </option>
            {COMPANY_SIZE_VALUES.map((value) => (
              <option key={value} value={value}>
                {value} employees
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="co-industry"
          label="Industry"
          accent="steel"
          error={fieldErrors.industry}
          required
        >
          <input
            id="co-industry"
            name="industry"
            type="text"
            required
            maxLength={120}
            placeholder="e.g. Defense tech, finance, logistics"
            className={cls.input}
          />
        </FormField>

        <FormField
          id="co-volume"
          label="Anticipated hires / year"
          accent="steel"
          error={fieldErrors.hiringVolume}
        >
          <select
            id="co-volume"
            name="hiringVolume"
            defaultValue=""
            className={cls.select}
          >
            <option value="">Select (optional)</option>
            {HIRING_VOLUME_VALUES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="co-region"
        label="Preferred event region"
        accent="steel"
        tooltip={REMOTE_TOOLTIP}
        error={fieldErrors.region}
        required
      >
        <select
          id="co-region"
          name="region"
          required
          defaultValue=""
          className={cls.select}
        >
          <option value="" disabled>
            Select a region
          </option>
          {EVENT_REGION_VALUES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="co-roles"
        label="Roles you're hiring for"
        accent="steel"
        hint="What positions would you fill from this talent pool? The more specific, the better we can match."
        error={fieldErrors.rolesHiring}
      >
        <textarea
          id="co-roles"
          name="rolesHiring"
          maxLength={2000}
          placeholder="e.g. Operations manager, security lead, project manager…"
          className={cls.textarea}
        />
      </FormField>

      {formError && (
        <p
          role="alert"
          className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 font-ui text-sm text-red-200"
        >
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-steel px-8 py-3.5 font-ui font-semibold uppercase tracking-[1px] text-ink transition duration-150 hover:-translate-y-px hover:opacity-95 hover:shadow-[0_4px_20px_rgb(var(--steel-rgb)/0.35)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        {isPending ? 'Submitting…' : 'Apply to hire'}
      </button>

      <p className="text-center font-ui text-xs italic text-mute">
        We qualify every company before extending an invitation.
      </p>
    </form>
  );
}
