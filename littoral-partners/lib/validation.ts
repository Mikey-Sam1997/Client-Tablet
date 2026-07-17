/**
 * Shared validation constants and helpers.
 *
 * Safe to import from both client and server code — no secrets, nothing
 * Node-specific. Both Server Actions re-validate every field using the
 * same helpers here, so the client copy is purely a UX nicety.
 *
 * The `*_VALUES` arrays are the single source of truth: the forms map
 * over them to render <option>s, and the actions use the matching
 * `isValid*` guard to reject anything a tampered client might submit.
 */

/**
 * A minimal, permissive email format check. Matches `local@domain.tld`,
 * rejects whitespace, caps length at 254. Kept loose on purpose: strict
 * RFC 5322 rejects legitimate addresses, and the real verification
 * happens when these people are contacted for an event.
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  if (email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Optional URL check. Empty is allowed (the field is optional); a
 * non-empty value must parse as http(s). Returns true for empty.
 */
export function isValidOptionalUrl(url: string): boolean {
  if (!url) return true;
  if (url.length > 300) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

// -------------------------------------------------------------------
// Candidate (transitioning service member) option sets
// -------------------------------------------------------------------

export const TRANSITION_VALUES = [
  'Already transitioned',
  'Within 6 months',
  '6–12 months out',
  '12+ months out',
] as const;
export type Transition = (typeof TRANSITION_VALUES)[number];
export function isValidTransition(value: string): value is Transition {
  return (TRANSITION_VALUES as readonly string[]).includes(value);
}

// The transition option that triggers the follow-up hiring-timeline
// question. Kept as a named constant so the form and the server action
// agree on exactly when that field is required.
export const ALREADY_TRANSITIONED: Transition = 'Already transitioned';

// Shown only when the applicant has already transitioned: how soon they
// want to land a role. Required in that case, ignored otherwise.
export const HIRING_TIMELINE_VALUES = [
  'Actively looking now',
  'Within 1 month',
  '1–3 months',
  '3–6 months',
  'Just exploring',
] as const;
export type HiringTimeline = (typeof HIRING_TIMELINE_VALUES)[number];
export function isValidHiringTimeline(value: string): value is HiringTimeline {
  return (HIRING_TIMELINE_VALUES as readonly string[]).includes(value);
}

// Enlisted through senior officer. Required for candidates.
export const RANK_VALUES = [
  'E-4',
  'E-5',
  'E-6',
  'E-7',
  'E-8',
  'E-9',
  'W-1 to W-5',
  'O-1 / O-2',
  'O-3',
  'O-4',
  'O-5',
  'O-6+',
] as const;
export type Rank = (typeof RANK_VALUES)[number];
export function isValidRank(value: string): value is Rank {
  return (RANK_VALUES as readonly string[]).includes(value);
}

// Preferred event location. San Diego and Virginia Beach are the
// in-person event cities; Remote keeps the applicant in the catalog for
// matching without attending an event in person. Shared by both the
// service-member and company forms — same three options, different
// tooltip meaning on each side (service members get cataloged; companies
// get notified of matches).
export const EVENT_REGION_VALUES = [
  'San Diego',
  'Virginia Beach',
  'Remote',
] as const;
export type EventRegion = (typeof EVENT_REGION_VALUES)[number];
export function isValidEventRegion(value: string): value is EventRegion {
  return (EVENT_REGION_VALUES as readonly string[]).includes(value);
}

// Resume upload. Required for candidates. Kept small and document-only;
// the server re-checks size and extension before uploading to storage.
export const RESUME_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
export const RESUME_ACCEPT = '.pdf,.doc,.docx';
export const RESUME_ALLOWED_EXT = ['pdf', 'doc', 'docx'] as const;
export function hasAllowedResumeExt(filename: string): boolean {
  const ext = filename.split('.').pop()?.toLowerCase() ?? '';
  return (RESUME_ALLOWED_EXT as readonly string[]).includes(ext);
}

// -------------------------------------------------------------------
// Company (employer) option sets
// -------------------------------------------------------------------

export const COMPANY_SIZE_VALUES = [
  '1–10',
  '11–50',
  '51–200',
  '201–1,000',
  '1,000+',
] as const;
export type CompanySize = (typeof COMPANY_SIZE_VALUES)[number];
export function isValidCompanySize(value: string): value is CompanySize {
  return (COMPANY_SIZE_VALUES as readonly string[]).includes(value);
}

export const HIRING_VOLUME_VALUES = [
  '1 hire',
  '2–3 hires',
  '4–5 hires',
  '6+ hires',
] as const;
export type HiringVolume = (typeof HIRING_VOLUME_VALUES)[number];
export function isValidOptionalHiringVolume(value: string): boolean {
  if (value === '') return true;
  return (HIRING_VOLUME_VALUES as readonly string[]).includes(value);
}
