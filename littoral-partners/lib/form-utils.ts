/**
 * Shared client-side form helpers. Safe to import from client
 * components; no secrets, no server-only APIs.
 */

/**
 * Return the first empty required field in a form, or null if every
 * required field is filled. Lets a form show a single "fill out all
 * required sections" message (and focus the offending field) instead of
 * round-tripping to the server for something the client can catch.
 *
 * Handles file inputs (checks `.files`) and text/select/textarea inputs
 * (checks trimmed `.value`).
 */
export function firstEmptyRequired(form: HTMLFormElement): HTMLElement | null {
  const required = Array.from(
    form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >('[required]'),
  );
  for (const el of required) {
    if (el instanceof HTMLInputElement && el.type === 'file') {
      if (!el.files || el.files.length === 0) return el;
    } else if (el.value.trim() === '') {
      return el;
    }
  }
  return null;
}
