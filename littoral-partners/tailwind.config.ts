/**
 * Tailwind configuration.
 *
 * Named color tokens resolve to CSS custom properties defined in
 * app/globals.css so raw CSS (gradients, pseudo-elements) and Tailwind
 * utilities share the exact same values.
 *   - ink    page background, near-black surface
 *   - slate  cards and section surfaces
 *   - gold   primary brand accent (candidate side)
 *   - steel  secondary accent (company side)
 *   - bone   body text
 *   - mute   secondary / descriptive copy
 *
 * Two accents on purpose: gold anchors the operator/candidate path,
 * steel-blue anchors the employer/company path, so the two-sided
 * application flow reads as two distinct doors from the first glance.
 */
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    // Squared corners everywhere. Overriding the whole borderRadius scale
    // (not extending) makes every rounded-* utility — including
    // rounded-lg / rounded-2xl / rounded-full — render with no radius, for
    // a sharper, more editorial look. Change these back to restore rounding.
    borderRadius: {
      none: '0',
      sm: '0',
      DEFAULT: '0',
      md: '0',
      lg: '0',
      xl: '0',
      '2xl': '0',
      '3xl': '0',
      full: '0',
    },
    extend: {
      colors: {
        // rgb() + <alpha-value> lets Tailwind opacity modifiers
        // (e.g. text-gold/85, bg-slate/45, border-steel/15) compile
        // against the CSS-variable palette.
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        slate: {
          DEFAULT: 'rgb(var(--slate-rgb) / <alpha-value>)',
          deep: 'var(--slate-deep)',
        },
        gold: {
          DEFAULT: 'rgb(var(--gold-rgb) / <alpha-value>)',
        },
        steel: {
          DEFAULT: 'rgb(var(--steel-rgb) / <alpha-value>)',
        },
        bone: 'rgb(var(--bone-rgb) / <alpha-value>)',
        mute: 'rgb(var(--mute-rgb) / <alpha-value>)',
      },
      fontFamily: {
        // Display: Oswald via next/font (--font-display) — a tall,
        // condensed, quasi-military sans for the wordmark + headlines.
        display: ['var(--font-display)', 'Georgia', 'serif'],
        // UI: Inter via next/font (--font-ui) for nav, labels, buttons.
        ui: [
          'var(--font-ui)',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
        // Body / editorial: Georgia, system-installed.
        serif: ['Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
