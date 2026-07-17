/**
 * Candidate application form (client component).
 *
 * For transitioning elite military service members. Required: name,
 * email, phone, rank, transition timeline, preferred event location,
 * three ranked settle-down cities, target roles, and a resume file.
 * Years of service and LinkedIn are optional. The resume is uploaded to
 * a private Supabase Storage bucket by the server action.
 *
 * Honeypot trap, client-side email pre-check, then submitCandidate with
 * a success screen / field error / form error.
 */

'use client';

import { useState, useTransition } from 'react';

import { submitCandidate } from '@/app/actions/submit-candidate';
import { FormField, fieldClasses } from '@/components/FormField';
import SuccessOverlay from '@/components/SuccessOverlay';
import { firstEmptyRequired } from '@/lib/form-utils';
import {
  RANK_VALUES,
  TRANSITION_VALUES,
  HIRING_TIMELINE_VALUES,
  ALREADY_TRANSITIONED,
  EVENT_REGION_VALUES,
  RESUME_ACCEPT,
} from '@/lib/validation';

const REMOTE_TOOLTIP =
  "San Diego and Virginia Beach are in-person events. Choose Remote if you can't attend — your resume and information are still cataloged, kept, and used to match you with companies looking to hire candidates like you.";

const cls = fieldClasses('gold');

/**
 * Progressive US phone formatter. The user types digits only; we insert
 * the parentheses, space, and hyphen as they go, and cap at 10 digits.
 * e.g. "5551234567" -> "(555) 123-4567".
 */
function formatUsPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(0, 10);
  if (d.length === 0) return '';
  if (d.length < 4) return `(${d}`;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export default function CandidateForm() {
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [resumeName, setResumeName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [transitionValue, setTransitionValue] = useState<string>('');
  const [isPending, startTransition] = useTransition();

  const showHiringTimeline = transitionValue === ALREADY_TRANSITIONED;

  const SUCCESS_TITLE = 'Application submitted successfully.';
  const SUCCESS_BODY =
    "Thank you for applying. We'll reach out if you're selected for an upcoming event — and if a company wants to interview you remotely, we'll reach out about that too.";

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
      setFieldErrors({ email: 'Please enter a valid email address.' });
      return;
    }

    startTransition(async () => {
      try {
        const result = await submitCandidate(formData);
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
        // Network hiccup or an unexpected server error — never leave the
        // user staring at a frozen button.
        setFormError(
          'Something went wrong on our end. Please try again in a moment.',
        );
      }
    });
  };

  if (submitted) {
    return (
      <>
        <div className="rounded-2xl border border-gold/25 bg-slate/60 p-10 text-center shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <p className="font-display text-3xl font-bold uppercase tracking-[1px] text-gold">
            {SUCCESS_TITLE}
          </p>
          <p className="mt-4 font-serif text-base leading-[1.7] text-bone">
            {SUCCESS_BODY}
          </p>
          <p className="mt-4 font-ui text-sm italic leading-[1.6] text-mute">
            Always free for service members.
          </p>
        </div>
        {overlayOpen && (
          <SuccessOverlay
            title={SUCCESS_TITLE}
            body={SUCCESS_BODY}
            accent="gold"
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
      className="space-y-5 rounded-2xl border border-gold/15 bg-slate/50 p-7 sm:p-9"
    >
      {/* Honeypot. Offscreen in CSS. */}
      <div aria-hidden="true" className="honeypot">
        <label>
          Website (leave blank)
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="c-firstName"
          label="First name"
          accent="gold"
          error={fieldErrors.firstName}
          required
        >
          <input
            id="c-firstName"
            name="firstName"
            type="text"
            required
            maxLength={80}
            autoComplete="given-name"
            className={cls.input}
          />
        </FormField>

        <FormField
          id="c-lastName"
          label="Last name"
          accent="gold"
          error={fieldErrors.lastName}
          required
        >
          <input
            id="c-lastName"
            name="lastName"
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
          id="c-email"
          label="Email"
          accent="gold"
          error={fieldErrors.email}
          required
        >
          <input
            id="c-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={cls.input}
          />
        </FormField>

        <FormField
          id="c-phone"
          label="Phone"
          accent="gold"
          error={fieldErrors.phone}
          required
        >
          <input
            id="c-phone"
            name="phone"
            type="tel"
            required
            inputMode="numeric"
            maxLength={14}
            autoComplete="tel"
            placeholder="(555) 123-4567"
            value={phone}
            onChange={(e) => setPhone(formatUsPhone(e.target.value))}
            className={cls.input}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="c-rank"
          label="Rank / pay grade"
          accent="gold"
          error={fieldErrors.rank}
          required
        >
          <select
            id="c-rank"
            name="rank"
            required
            defaultValue=""
            className={cls.select}
          >
            <option value="" disabled>
              Select your rank
            </option>
            {RANK_VALUES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="c-years"
          label="Years of service"
          accent="gold"
          error={fieldErrors.yearsOfService}
        >
          <input
            id="c-years"
            name="yearsOfService"
            type="number"
            min={0}
            max={45}
            inputMode="numeric"
            placeholder="Optional"
            className={cls.input}
          />
        </FormField>
      </div>

      <FormField
        id="c-transition"
        label="Transition timeline"
        accent="gold"
        error={fieldErrors.transition}
        required
      >
        <select
          id="c-transition"
          name="transition"
          required
          value={transitionValue}
          onChange={(e) => setTransitionValue(e.target.value)}
          className={cls.select}
        >
          <option value="" disabled>
            When do you separate?
          </option>
          {TRANSITION_VALUES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </FormField>

      {showHiringTimeline && (
        <FormField
          id="c-hiringTimeline"
          label="When are you looking to land a role?"
          accent="gold"
          error={fieldErrors.hiringTimeline}
          required
        >
          <select
            id="c-hiringTimeline"
            name="hiringTimeline"
            required
            defaultValue=""
            className={cls.select}
          >
            <option value="" disabled>
              Select a timeline
            </option>
            {HIRING_TIMELINE_VALUES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </FormField>
      )}

      <FormField
        id="c-region"
        label="Preferred event location"
        accent="gold"
        tooltip={REMOTE_TOOLTIP}
        error={fieldErrors.region}
        required
      >
        <select
          id="c-region"
          name="region"
          required
          defaultValue=""
          className={cls.select}
        >
          <option value="" disabled>
            Select a location
          </option>
          {EVENT_REGION_VALUES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="c-settle1"
        label="Where do you want to settle down after service?"
        accent="gold"
        hint="Type your top three cities, in order of preference."
        error={
          fieldErrors.settle1 || fieldErrors.settle2 || fieldErrors.settle3
        }
        required
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            id="c-settle1"
            name="settle1"
            type="text"
            required
            maxLength={120}
            autoComplete="off"
            placeholder="1. Top choice"
            className={cls.input}
          />
          <input
            name="settle2"
            type="text"
            required
            maxLength={120}
            autoComplete="off"
            placeholder="2. Second choice"
            aria-label="Second choice city"
            className={cls.input}
          />
          <input
            name="settle3"
            type="text"
            required
            maxLength={120}
            autoComplete="off"
            placeholder="3. Last choice"
            aria-label="Last choice city"
            className={cls.input}
          />
        </div>
      </FormField>

      <FormField
        id="c-resume"
        label="Resume"
        accent="gold"
        hint="PDF, DOC, or DOCX — up to 5 MB."
        error={fieldErrors.resume}
        required
      >
        <input
          id="c-resume"
          name="resume"
          type="file"
          required
          accept={RESUME_ACCEPT}
          onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? '')}
          className="block w-full cursor-pointer rounded-lg border border-white/10 bg-ink text-sm text-bone transition file:mr-4 file:cursor-pointer file:border-0 file:bg-gold file:px-4 file:py-3 file:font-ui file:text-sm file:font-semibold file:uppercase file:tracking-[0.5px] file:text-ink hover:border-gold/50"
        />
        {resumeName && (
          <p className="mt-2 font-ui text-xs text-mute">
            Selected: <span className="text-bone">{resumeName}</span>
          </p>
        )}
      </FormField>

      <FormField
        id="c-targetRoles"
        label="Target roles or industries"
        accent="gold"
        hint="What kind of work are you moving toward? This helps us match you to the right companies."
        error={fieldErrors.targetRoles}
        required
      >
        <input
          id="c-targetRoles"
          name="targetRoles"
          type="text"
          required
          maxLength={500}
          placeholder="e.g. defense tech, private equity, investment banking, energy"
          className={cls.input}
        />
      </FormField>

      <FormField
        id="c-linkedin"
        label="LinkedIn"
        accent="gold"
        error={fieldErrors.linkedin}
      >
        <input
          id="c-linkedin"
          name="linkedin"
          type="url"
          maxLength={300}
          placeholder="https://linkedin.com/in/… (optional)"
          className={cls.input}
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
        className="w-full rounded-lg bg-gold px-8 py-3.5 font-ui font-semibold uppercase tracking-[1px] text-ink transition duration-150 hover:-translate-y-px hover:opacity-95 hover:shadow-[0_4px_20px_rgb(var(--gold-rgb)/0.35)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        {isPending ? 'Submitting…' : 'Submit application'}
      </button>

      <p className="text-center font-ui text-xs italic text-mute">
        Every applicant is personally reviewed. Always free for service members.
      </p>
    </form>
  );
}
