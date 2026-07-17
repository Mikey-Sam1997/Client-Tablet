/**
 * Shared server-side plumbing for the two application forms.
 *
 * Both Server Actions (submit-candidate, submit-company) run the same
 * gauntlet before they touch their own table: resolve the caller IP,
 * apply the two-tier rate limit, and build a service-role Supabase
 * client. Factoring it here keeps the two
 * actions focused on their own field validation and insert shape, and
 * guarantees the security order is identical on both paths.
 *
 * This module is server-only. It reads server-only env vars and calls
 * next/headers, so it must never be imported by a client component.
 */

import 'server-only';

import { headers } from 'next/headers';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import {
  checkAttemptRateLimit,
  checkVerifiedRateLimit,
} from '@/lib/rate-limit';

export const GENERIC_ERROR =
  'Something went wrong on our end. Please try again in a moment.';

/** Return shape shared by both actions. */
export type SubmitResult =
  | { ok: true }
  | { ok: false; error: string; field?: string };

/**
 * Resolve the real client IP. On Vercel / behind most reverse proxies
 * it lives in `x-forwarded-for` (first value in the list). `headers()`
 * is async in Next.js 15+, so always await it.
 */
export async function resolveClientIp(): Promise<string> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get('x-forwarded-for');
  return (
    forwardedFor?.split(',')[0]?.trim() ||
    requestHeaders.get('x-real-ip') ||
    'unknown'
  );
}

/**
 * Light pre-gate + strict post-success check, in that order. Returns a
 * friendly "please wait" error when either tier rejects. Recording the
 * strict slot happens later, only after a row actually lands, via
 * `recordVerifiedSubmission` in the calling action.
 */
export function checkRateLimits(ip: string): SubmitResult {
  const attemptLimit = checkAttemptRateLimit(ip);
  if (!attemptLimit.allowed) {
    return { ok: false, error: 'Please wait a moment before trying again.' };
  }
  const verifiedLimit = checkVerifiedRateLimit(ip);
  if (!verifiedLimit.allowed) {
    return { ok: false, error: 'Please wait a moment before trying again.' };
  }
  return { ok: true };
}

/**
 * Build a service-role Supabase client. This client bypasses RLS and
 * must only ever be used server-side. Returns null (and logs) when the
 * env vars are missing so callers can surface the generic error.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    console.error('[submission] Supabase env vars are not set.');
    return null;
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
