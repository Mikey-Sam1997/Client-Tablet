/**
 * Presentational form-field helpers shared by both application forms.
 *
 * `accent` switches the focus ring and the required-asterisk color so
 * the candidate form (gold) and company form (steel) each keep their
 * own brand accent without duplicating markup. The class strings are
 * full literals in each ternary branch so Tailwind's content scanner
 * keeps them in the build.
 */

export type Accent = 'gold' | 'steel';

export function fieldClasses(accent: Accent) {
  const ring =
    accent === 'gold'
      ? 'focus:border-gold focus:ring-gold/40'
      : 'focus:border-steel focus:ring-steel/40';
  const base =
    'block w-full rounded-lg border border-white/10 bg-ink px-4 py-3 text-bone transition focus:outline-none focus:ring-1';
  return {
    input: `${base} placeholder-mute/50 ${ring}`,
    select: `${base} ${ring}`,
    textarea: `${base} placeholder-mute/50 ${ring} min-h-[100px] resize-y`,
  };
}

export function FormField({
  id,
  label,
  error,
  required,
  accent,
  hint,
  tooltip,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  accent: Accent;
  hint?: string;
  tooltip?: string;
  children: React.ReactNode;
}) {
  const asterisk = accent === 'gold' ? 'text-gold' : 'text-steel';
  const ring =
    accent === 'gold'
      ? 'hover:border-gold hover:text-gold focus-visible:ring-gold/60'
      : 'hover:border-steel hover:text-steel focus-visible:ring-steel/60';
  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5">
        <label
          htmlFor={id}
          className="block font-ui text-sm font-semibold text-bone"
        >
          {label} {required && <span className={asterisk}>*</span>}
        </label>
        {tooltip && (
          <span className="group relative inline-flex">
            <button
              type="button"
              aria-label={`More information about ${label}`}
              className={`grid h-4 w-4 place-items-center rounded-full border border-mute/50 text-[10px] font-bold leading-none text-mute transition focus:outline-none focus-visible:ring-1 ${ring}`}
            >
              i
            </button>
            <span
              role="tooltip"
              className="pointer-events-none absolute left-1/2 top-6 z-30 w-64 -translate-x-1/2 rounded-lg border border-white/10 bg-slate-deep p-3 text-left font-ui text-xs font-normal normal-case leading-relaxed text-bone opacity-0 shadow-[0_8px_30px_rgba(0,0,0,0.55)] transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
            >
              {tooltip}
            </span>
          </span>
        )}
      </div>
      {hint && <p className="mb-2 font-ui text-xs text-mute">{hint}</p>}
      {children}
      {error && <p className="mt-2 font-ui text-sm text-red-300">{error}</p>}
    </div>
  );
}
