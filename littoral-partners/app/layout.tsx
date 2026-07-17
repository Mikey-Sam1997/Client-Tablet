/**
 * Root layout for the entire app.
 *
 * Type system:
 *   Display  Oswald — condensed, quasi-military sans for the wordmark
 *            and section headlines. Loaded via next/font (self-hosted,
 *            preloaded, FOUT-free).
 *   UI       Inter — nav, buttons, form labels, microcopy.
 *   Body     Georgia (system-installed) — long-form reading, so we
 *            don't pay a loading cost for the editorial text font.
 */

import type { Metadata } from 'next';
import { Oswald, Inter } from 'next/font/google';

import ScrollMotion from '@/components/ScrollMotion';
import SiteHeader from '@/components/SiteHeader';
import { checkRequiredEnv } from '@/lib/env-check';
import './globals.css';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ui',
  display: 'swap',
});

// Surface missing Supabase env vars in the server logs the first time
// this module loads in a worker. Cheap, idempotent.
checkRequiredEnv();

export const metadata: Metadata = {
  metadataBase: new URL('https://littoralpartners.co'),
  title:
    'Littoral Partners | Where elite military service members meet elite employers',
  description:
    'Littoral Partners is a boutique firm that places transitioning elite military talent with industry-leading companies through curated, invite-only hiring events.',
  openGraph: {
    title:
      'Littoral Partners | Where elite military service members meet elite employers',
    description:
      'Littoral Partners is a boutique firm that places transitioning elite military talent with industry-leading companies through curated, invite-only hiring events.',
    type: 'website',
    url: 'https://littoralpartners.co',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Littoral Partners | Where elite military service members meet elite employers',
    description:
      'Littoral Partners is a boutique firm that places transitioning elite military talent with industry-leading companies through curated, invite-only hiring events.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body>
        <ScrollMotion />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
