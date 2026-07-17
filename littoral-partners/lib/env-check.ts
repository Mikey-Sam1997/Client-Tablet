/**
 * Startup env var sanity check.
 *
 * Imported once from the root layout so it runs the first time any
 * server worker boots. After that, the module-level `hasChecked` flag
 * skips the work on subsequent requests.
 *
 * Why this exists:
 *   When the Supabase env vars are missing, the forms fail
 *   with a generic "Something went wrong" error and there is nothing in
 *   the browser to point a developer at the real cause. This helper
 *   makes that mistake loud in the server logs the moment the process
 *   starts, in both development and production.
 */

const REQUIRED_VARS = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
] as const;

type RequiredVar = (typeof REQUIRED_VARS)[number];

let hasChecked = false;

export function checkRequiredEnv(): void {
  if (hasChecked) return;
  hasChecked = true;

  const missing: RequiredVar[] = REQUIRED_VARS.filter(
    (name) => !process.env[name] || process.env[name]?.trim().length === 0,
  );

  if (missing.length === 0) return;

  const isProd = process.env.NODE_ENV === 'production';
  const log = isProd ? console.error : console.warn;
  const label = isProd ? 'PRODUCTION' : 'development';

  log(
    `[env-check] ${label}: ${missing.length} required env var(s) missing. ` +
      `The application forms WILL NOT WORK until these are set:`,
  );
  for (const name of missing) {
    log(`[env-check]   - ${name}`);
  }
  log(
    '[env-check] See .env.local.example for what each variable does, ' +
      'then set them in your local .env.local or in your Vercel project ' +
      'settings.',
  );
}

/**
 * True only when running locally with `next dev`. Safe to call from
 * client components because `NODE_ENV` is statically inlined by the
 * Next bundler.
 */
export function isDevEnv(): boolean {
  return process.env.NODE_ENV !== 'production';
}
