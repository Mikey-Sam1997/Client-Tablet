/**
 * Two-tier in-memory rate limiter.
 *
 * WHY TWO TIERS
 *   Recording an IP on every "allowed" call, BEFORE the DB runs, means
 *   any failed attempt (DB hiccup, validation error) burns the user's
 *   slot, and a real person retrying after a typo sees "please wait"
 *   even though no row was inserted.
 *
 *   The fix is two layers:
 *
 *     1. ATTEMPT TIER (light pre-gate)
 *        A rolling window counting every submission attempt per IP.
 *        Sheds obvious flood traffic before we spend a Supabase query.
 *        Generous enough that a normal user mashing submit or fixing
 *        typos never trips.
 *
 *     2. VERIFIED TIER (strict, post-success)
 *        Records the IP only after a submission actually results in a
 *        row in the DB (insert ok, or unique-violation which means the
 *        row already exists). One verified submission per 60s. Retries
 *        that fail before insert never charge this bucket.
 *
 * PRODUCTION UPGRADE
 *   Both Maps live in the memory of a single Node process. On Vercel
 *   serverless or any horizontally-scaled deployment, each instance
 *   keeps its own state. Before real launch, swap the storage layer for
 *   Upstash Redis (https://upstash.com) or an Edge Config store. The
 *   four exported functions are deliberately narrow so the swap is a
 *   single-file change.
 */

// -------------------------------------------------------------------
// Attempt tier (light pre-gate)
// -------------------------------------------------------------------
const attemptsByIp = new Map<string, number[]>();
const ATTEMPT_WINDOW_MS = 60_000;
const MAX_ATTEMPTS_PER_WINDOW = 10;

// -------------------------------------------------------------------
// Verified tier (strict post-success)
// -------------------------------------------------------------------
const verifiedByIp = new Map<string, number>();
const VERIFIED_WINDOW_MS = 60_000;

// Compact the Maps whenever they cross this size so long-lived dev
// sessions don't accumulate stale entries forever.
const CLEANUP_THRESHOLD = 1_000;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds?: number;
}

/**
 * Light pre-gate. Records the attempt timestamp AND checks whether the
 * IP has exceeded MAX_ATTEMPTS_PER_WINDOW in the last window.
 *
 * Call this first, before any expensive work (Supabase queries).
 * Generous on purpose: only true flooders should ever see this reject.
 */
export function checkAttemptRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const cutoff = now - ATTEMPT_WINDOW_MS;
  const previous = (attemptsByIp.get(ip) ?? []).filter((t) => t > cutoff);

  if (previous.length >= MAX_ATTEMPTS_PER_WINDOW) {
    const oldestRetained = previous[0];
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(
        (oldestRetained + ATTEMPT_WINDOW_MS - now) / 1000,
      ),
    };
  }

  previous.push(now);
  attemptsByIp.set(ip, previous);

  if (attemptsByIp.size > CLEANUP_THRESHOLD) {
    for (const [key, timestamps] of attemptsByIp.entries()) {
      const live = timestamps.filter((t) => t > cutoff);
      if (live.length === 0) attemptsByIp.delete(key);
      else attemptsByIp.set(key, live);
    }
  }

  return { allowed: true };
}

/**
 * Strict post-success gate. Check-only, never records.
 *
 * Call this BEFORE the DB lookup/insert so we reject obvious duplicate
 * spam from an IP that already had a verified submission land within
 * the window. Record the slot with `recordVerifiedSubmission` only
 * after the row actually exists.
 */
export function checkVerifiedRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const last = verifiedByIp.get(ip);
  if (last && now - last < VERIFIED_WINDOW_MS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((VERIFIED_WINDOW_MS - (now - last)) / 1000),
    };
  }
  return { allowed: true };
}

/**
 * Record that this IP just produced a verified submission (either an
 * accepted insert or a duplicate-email collision, both of which mean a
 * row for this user exists in the table).
 *
 * This closes the 60s window for the strict tier. Do NOT call this on
 * validation failures or transient DB errors.
 */
export function recordVerifiedSubmission(ip: string): void {
  const now = Date.now();
  verifiedByIp.set(ip, now);

  if (verifiedByIp.size > CLEANUP_THRESHOLD) {
    for (const [key, ts] of verifiedByIp.entries()) {
      if (now - ts > VERIFIED_WINDOW_MS) {
        verifiedByIp.delete(key);
      }
    }
  }
}
