/**
 * Server Action: submitCandidate
 *
 * Applications from transitioning elite military service members.
 * Candidates attend events free, so this is a lead-capture + vetting
 * intake, not a payment flow.
 * The resume file is uploaded to a private Supabase Storage bucket
 * ("resumes") and the object path is stored on the row.
 *
 * Order of operations (same security spine as submitCompany):
 *   1. Honeypot check — fake success if the hidden field is filled.
 *   2. Pull + trim every field; grab the resume File.
 *   3. Server-side validation (never trust the client).
 *   4. Resolve caller IP.
 *   5. Two-tier per-IP rate limit (check only).
 *   6. Duplicate-email check against sof_candidates.
 *   7. Upload the resume to Storage, then insert the row.
 *   8. Record the strict rate-limit slot only after a row exists.
 */

'use server';

import { randomUUID } from 'node:crypto';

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
  isValidRank,
  isValidTransition,
  isValidHiringTimeline,
  isValidEventRegion,
  ALREADY_TRANSITIONED,
  RESUME_MAX_BYTES,
  hasAllowedResumeExt,
} from '@/lib/validation';

const RESUME_BUCKET = 'resumes';

export async function submitCandidate(
  formData: FormData,
): Promise<SubmitResult> {
  // 1. Honeypot — a real user never fills the offscreen `website` field.
  const honeypotValue = formData.get('website');
  if (honeypotValue && String(honeypotValue).trim().length > 0) {
    return { ok: true };
  }

  // 2. Pull fields.
  const firstName = String(formData.get('firstName') ?? '').trim();
  const lastName = String(formData.get('lastName') ?? '').trim();
  const email = String(formData.get('email') ?? '')
    .trim()
    .toLowerCase();
  const phone = String(formData.get('phone') ?? '').trim();
  const rank = String(formData.get('rank') ?? '').trim();
  const yearsOfServiceRaw = String(formData.get('yearsOfService') ?? '').trim();
  const transition = String(formData.get('transition') ?? '').trim();
  const hiringTimelineRaw = String(formData.get('hiringTimeline') ?? '').trim();
  const region = String(formData.get('region') ?? '').trim();
  const settle1 = String(formData.get('settle1') ?? '').trim();
  const settle2 = String(formData.get('settle2') ?? '').trim();
  const settle3 = String(formData.get('settle3') ?? '').trim();
  const targetRoles = String(formData.get('targetRoles') ?? '').trim();
  const linkedin = String(formData.get('linkedin') ?? '').trim();
  const resume = formData.get('resume');

  // 3. Validation.
  if (firstName.length === 0 || firstName.length > 80) {
    return { ok: false, error: 'First name is required.', field: 'firstName' };
  }
  if (lastName.length === 0 || lastName.length > 80) {
    return { ok: false, error: 'Last name is required.', field: 'lastName' };
  }
  if (!isValidEmail(email)) {
    return {
      ok: false,
      error: 'Please enter a valid email address.',
      field: 'email',
    };
  }
  if (phone.length === 0 || phone.length > 40) {
    return {
      ok: false,
      error: 'A phone number is required.',
      field: 'phone',
    };
  }
  if (!isValidRank(rank)) {
    return { ok: false, error: 'Please select your rank.', field: 'rank' };
  }
  if (!isValidTransition(transition)) {
    return {
      ok: false,
      error: 'Please tell us your transition timeline.',
      field: 'transition',
    };
  }

  // Hiring timeline — only required (and only stored) when the applicant
  // has already transitioned. Ignored for everyone else so a tampered
  // client can't sneak a value onto a pre-separation application.
  let hiringTimeline: string | null = null;
  if (transition === ALREADY_TRANSITIONED) {
    if (!isValidHiringTimeline(hiringTimelineRaw)) {
      return {
        ok: false,
        error: 'Please tell us when you are looking to land a role.',
        field: 'hiringTimeline',
      };
    }
    hiringTimeline = hiringTimelineRaw;
  }

  if (!isValidEventRegion(region)) {
    return {
      ok: false,
      error: 'Please choose a preferred location.',
      field: 'region',
    };
  }

  // Ranked cities where the member wants to settle after service. All
  // three required; bounded length each.
  const settleChoices = [
    { field: 'settle1', value: settle1, label: 'top' },
    { field: 'settle2', value: settle2, label: 'second' },
    { field: 'settle3', value: settle3, label: 'third' },
  ] as const;
  for (const choice of settleChoices) {
    if (choice.value.length === 0 || choice.value.length > 120) {
      return {
        ok: false,
        error: `Please enter your ${choice.label} city choice.`,
        field: choice.field,
      };
    }
  }

  // Years of service — optional, but bounded when present.
  let yearsOfService: number | null = null;
  if (yearsOfServiceRaw.length > 0) {
    const parsed = Number.parseInt(yearsOfServiceRaw, 10);
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 45) {
      return {
        ok: false,
        error: 'Please enter valid years of service (0–45).',
        field: 'yearsOfService',
      };
    }
    yearsOfService = parsed;
  }

  if (targetRoles.length === 0 || targetRoles.length > 500) {
    return {
      ok: false,
      error: 'Please tell us the roles or industries you are targeting.',
      field: 'targetRoles',
    };
  }
  if (!isValidOptionalUrl(linkedin)) {
    return {
      ok: false,
      error: 'Please enter a valid LinkedIn URL (including https://).',
      field: 'linkedin',
    };
  }

  // Resume — required. Must be a non-empty File of an allowed type/size.
  if (!(resume instanceof File) || resume.size === 0) {
    return {
      ok: false,
      error: 'Please attach your resume.',
      field: 'resume',
    };
  }
  if (resume.size > RESUME_MAX_BYTES) {
    return {
      ok: false,
      error: 'Your resume must be under 5 MB.',
      field: 'resume',
    };
  }
  if (!hasAllowedResumeExt(resume.name)) {
    return {
      ok: false,
      error: 'Resume must be a PDF, DOC, or DOCX file.',
      field: 'resume',
    };
  }

  // 4. Resolve IP.
  const clientIp = await resolveClientIp();

  // 5. Rate limits (check only — the slot is recorded after insert).
  const limited = checkRateLimits(clientIp);
  if (!limited.ok) return limited;

  // 6. Supabase admin client.
  const supabaseAdmin = getSupabaseAdmin();
  if (!supabaseAdmin) return { ok: false, error: GENERIC_ERROR };

  // 7a. Duplicate email check.
  const { data: existing, error: lookupError } = await supabaseAdmin
    .from('sof_candidates')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  if (lookupError) {
    console.error('[submitCandidate] Supabase lookup error:', lookupError);
    return { ok: false, error: GENERIC_ERROR };
  }
  if (existing) {
    recordVerifiedSubmission(clientIp);
    return {
      ok: false,
      error: "You've already applied — we have your application.",
      field: 'email',
    };
  }

  // 7b. Upload the resume to the private Storage bucket.
  const safeExt = resume.name.split('.').pop()?.toLowerCase() ?? 'pdf';
  const resumePath = `${randomUUID()}.${safeExt}`;
  const resumeBuffer = Buffer.from(await resume.arrayBuffer());
  const { error: uploadError } = await supabaseAdmin.storage
    .from(RESUME_BUCKET)
    .upload(resumePath, resumeBuffer, {
      contentType: resume.type || 'application/octet-stream',
      upsert: false,
    });

  if (uploadError) {
    console.error('[submitCandidate] Resume upload error:', uploadError);
    return { ok: false, error: GENERIC_ERROR };
  }

  // 7c. Insert the row.
  const { error: insertError } = await supabaseAdmin
    .from('sof_candidates')
    .insert({
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      rank,
      years_of_service: yearsOfService,
      transition_timeline: transition,
      hiring_timeline: hiringTimeline,
      preferred_region: region,
      settle_city_1: settle1,
      settle_city_2: settle2,
      settle_city_3: settle3,
      target_roles: targetRoles,
      resume_path: resumePath,
      linkedin_url: linkedin || null,
      ip_address: clientIp,
    });

  if (insertError) {
    // Best-effort: the row never landed, so remove the resume we just
    // uploaded rather than leave an orphaned file in the bucket.
    try {
      await supabaseAdmin.storage.from(RESUME_BUCKET).remove([resumePath]);
    } catch (cleanupError) {
      console.error('[submitCandidate] Orphan cleanup failed:', cleanupError);
    }

    const isUniqueViolation =
      typeof insertError.code === 'string' && insertError.code === '23505';
    if (isUniqueViolation) {
      recordVerifiedSubmission(clientIp);
      return {
        ok: false,
        error: "You've already applied — we have your application.",
        field: 'email',
      };
    }
    console.error('[submitCandidate] Supabase insert error:', insertError);
    return { ok: false, error: GENERIC_ERROR };
  }

  // 8. Close the strict window now that a row exists.
  recordVerifiedSubmission(clientIp);
  return { ok: true };
}
