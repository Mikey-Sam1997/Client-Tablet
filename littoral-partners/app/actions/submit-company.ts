/**
 * Server Action: submitCompany
 *
 * Handles applications from employers who want a seat at an event.
 * Companies pay a fee to attend plus a placement fee when they hire, but
 * this form is only the interest application — no payment here. It
 * captures who they are and what they're hiring for so the firm can
 * qualify them before extending an invitation.
 *
 * Same security spine as submitCandidate:
 *   honeypot → validate → IP → rate limit → dedupe → insert.
 */

'use server';

import {
  GENERIC_ERROR,
  type SubmitResult,
  resolveClientIp,
  checkRateLimits,
  getSupabaseAdmin,
} from '@/lib/server/submission';
import { recordVerifiedSubmission } from '@/lib/rate-limit';
import {
  isValidEmail,
  isValidOptionalUrl,
  isValidEventRegion,
  isValidCompanySize,
  isValidOptionalHiringVolume,
} from '@/lib/validation';

export async function submitCompany(
  formData: FormData,
): Promise<SubmitResult> {
  // 1. Honeypot.
  const honeypotValue = formData.get('website');
  if (honeypotValue && String(honeypotValue).trim().length > 0) {
    return { ok: true };
  }

  // 2. Pull fields.
  const companyName = String(formData.get('companyName') ?? '').trim();
  const contactFirstName = String(
    formData.get('contactFirstName') ?? '',
  ).trim();
  const contactLastName = String(formData.get('contactLastName') ?? '').trim();
  const email = String(formData.get('email') ?? '')
    .trim()
    .toLowerCase();
  const jobTitle = String(formData.get('jobTitle') ?? '').trim();
  // Company website is a real, meaningful field here (not the honeypot).
  // The bot trap is the separate offscreen `website` field checked above.
  const companyUrl = String(formData.get('companyUrl') ?? '').trim();
  const companySize = String(formData.get('companySize') ?? '').trim();
  const industry = String(formData.get('industry') ?? '').trim();
  const rolesHiring = String(formData.get('rolesHiring') ?? '').trim();
  const region = String(formData.get('region') ?? '').trim();
  const hiringVolume = String(formData.get('hiringVolume') ?? '').trim();

  // 3. Validation.
  if (companyName.length === 0 || companyName.length > 120) {
    return {
      ok: false,
      error: 'Company name is required.',
      field: 'companyName',
    };
  }
  if (contactFirstName.length === 0 || contactFirstName.length > 80) {
    return {
      ok: false,
      error: 'First name is required.',
      field: 'contactFirstName',
    };
  }
  if (contactLastName.length === 0 || contactLastName.length > 80) {
    return {
      ok: false,
      error: 'Last name is required.',
      field: 'contactLastName',
    };
  }
  if (!isValidEmail(email)) {
    return {
      ok: false,
      error: 'Please enter a valid work email address.',
      field: 'email',
    };
  }
  if (jobTitle.length === 0 || jobTitle.length > 120) {
    return {
      ok: false,
      error: 'Your title is required.',
      field: 'jobTitle',
    };
  }
  if (!isValidOptionalUrl(companyUrl)) {
    return {
      ok: false,
      error: 'Please enter a valid company URL (including https://).',
      field: 'companyUrl',
    };
  }
  if (!isValidCompanySize(companySize)) {
    return {
      ok: false,
      error: 'Please select your company size.',
      field: 'companySize',
    };
  }
  if (industry.length === 0 || industry.length > 120) {
    return {
      ok: false,
      error: 'Industry is required.',
      field: 'industry',
    };
  }
  if (rolesHiring.length > 2000) {
    return {
      ok: false,
      error: 'Please keep the roles summary under 2000 characters.',
      field: 'rolesHiring',
    };
  }
  if (!isValidEventRegion(region)) {
    return {
      ok: false,
      error: 'Please choose a preferred region.',
      field: 'region',
    };
  }
  if (!isValidOptionalHiringVolume(hiringVolume)) {
    return {
      ok: false,
      error: 'Please select a valid hiring volume.',
      field: 'hiringVolume',
    };
  }

  // 4. Resolve IP.
  const clientIp = await resolveClientIp();

  // 5. Rate limits.
  const limited = checkRateLimits(clientIp);
  if (!limited.ok) return limited;

  // 6. Supabase admin client.
  const supabaseAdmin = getSupabaseAdmin();
  if (!supabaseAdmin) return { ok: false, error: GENERIC_ERROR };

  // 7a. Duplicate email check.
  const { data: existing, error: lookupError } = await supabaseAdmin
    .from('sof_companies')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  if (lookupError) {
    console.error('[submitCompany] Supabase lookup error:', lookupError);
    return { ok: false, error: GENERIC_ERROR };
  }
  if (existing) {
    recordVerifiedSubmission(clientIp);
    return {
      ok: false,
      error: "We've already got an application from this email.",
      field: 'email',
    };
  }

  // 7b. Insert.
  const { error: insertError } = await supabaseAdmin
    .from('sof_companies')
    .insert({
      company_name: companyName,
      contact_first_name: contactFirstName,
      contact_last_name: contactLastName,
      email,
      job_title: jobTitle,
      company_url: companyUrl || null,
      company_size: companySize,
      industry,
      roles_hiring: rolesHiring || null,
      preferred_region: region,
      hiring_volume: hiringVolume || null,
      ip_address: clientIp,
    });

  if (insertError) {
    const isUniqueViolation =
      typeof insertError.code === 'string' && insertError.code === '23505';
    if (isUniqueViolation) {
      recordVerifiedSubmission(clientIp);
      return {
        ok: false,
        error: "We've already got an application from this email.",
        field: 'email',
      };
    }
    console.error('[submitCompany] Supabase insert error:', insertError);
    return { ok: false, error: GENERIC_ERROR };
  }

  // 8. Close the strict window.
  recordVerifiedSubmission(clientIp);
  return { ok: true };
}
