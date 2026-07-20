# Littoral Partners

Single-page landing site (plus About, How It Works, and FAQ pages) for
**Littoral Partners** — a boutique placement firm that connects transitioning
elite military service members (Navy SEALs, pilots, submariners, and Marines)
with top-tier employers through curated, invite-only, in-person
events. Launching with a San Diego pilot.

Two application flows on one page:

- **Service members** (transitioning elite military talent) apply to attend — free. Required:
  name, email, phone, rank, transition timeline, target roles, and a resume
  file. The resume uploads to a private Supabase Storage bucket.
- **Companies** apply for a limited seat — an attendance fee + placement fee
  handled off-platform once they're qualified.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS — dark palette, **gold** for the operator side, **steel** for
  the company side
- Supabase for the two application tables (`sof_candidates`, `sof_companies`)
- Two Next.js **Server Actions** for submissions (no REST endpoints), both
  running the same security spine in `lib/server/submission.ts`

## File map

```
app/
  layout.tsx                 Root layout: fonts (Oswald + Inter)
  page.tsx                   Hero → HowItWorks → OperatorGallery → Apply → Footer
  globals.css                Tailwind + palette + honeypot + motion
  actions/
    submit-candidate.ts      Server Action: validate → dedupe → insert
    submit-company.ts        Server Action: same spine, company shape
components/
  Hero.tsx                   Wordmark, positioning, two CTAs, stat strip
  HowItWorks.tsx             Format, 3-step process, per-audience value columns
  ApplySection.tsx           Tab toggle between the two forms (client)
  CandidateForm.tsx          Operator application form (gold)
  CompanyForm.tsx            Company application form (steel)
  FormField.tsx              Shared accent-aware field + input styles
  ScrollMotion.tsx           IntersectionObserver scroll-reveal driver
  Footer.tsx
lib/
  validation.ts              Option sets + email/URL guards (client + server)
  rate-limit.ts              Two-tier in-memory per-IP limiter
  env-check.ts               Startup env-var sanity check
  server/
    submission.ts            Shared IP + rate-limit + Supabase
supabase-schema.sql          Two tables, indexes, RLS lockdown
.env.local.example           Env var template
```

## Operator photos

The hero background and the "caliber of the room" mosaic pull five local
images from `public/` (already in place):

| File | Where it appears |
| --- | --- |
| `hero-halo.webp` | Full-screen hero background (HALO free-fall) |
| `op-divers.png` | Gallery tile — "By sea" (combat divers + flag) |
| `op-winter.webp` | Gallery tile — "By land" (arctic operator) |
| `op-night-nvg.png` | Gallery tile — "By night" (green NVG) |
| `op-aurora.png` | Gallery tile — "By stealth" (night silhouette) |

To swap any of them, drop a replacement in `public/` and either keep the
same filename or update the matching `src` in `components/Hero.tsx` /
`components/OperatorGallery.tsx` / `app/globals.css`. The layout is
graceful if a file is missing (hero falls back to its dark glow, tiles
show dark frames). Confirm you have the rights to use each image before
going live.

## Setup

### 1. Install

```bash
cd sof-hires
npm install
```

### 2. Supabase

1. Create a project at https://supabase.com.
2. Open **SQL** → **New query**, paste all of `supabase-schema.sql`, **Run**.
   This also creates the private `resumes` Storage bucket used for operator
   resume uploads. To read a resume later, look up the row's `resume_path`
   and generate a signed URL:
   `supabaseAdmin.storage.from('resumes').createSignedUrl(resume_path, 60)`.
3. In **Project Settings → API**, copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** secret → `SUPABASE_SERVICE_ROLE_KEY` (server-only, never
     ship to the browser)

### 3. Env vars

```bash
cp .env.local.example .env.local
```

Paste the three values in. Then:

```bash
npm run dev
```

Open http://localhost:3000, submit a test application on each tab, and confirm
the rows land in `sof_candidates` / `sof_companies` in the Supabase Table
Editor.

## Reviewing applications

Nothing is auto-approved. Every row lands with
`verification_status = 'pending'`. Review against the SOF network / LinkedIn /
company diligence, then update the row:

```sql
UPDATE public.sof_candidates
SET verification_status = 'verified',
    verification_notes  = 'Confirmed via NSW network 2026-xx-xx'
WHERE id = 'the-row-uuid';
```

Use `flagged` for a second look and `rejected` to keep the row so the same
email can't re-enter through the duplicate check.

## Security

Every submission runs, server-side, in this order (shared by both actions):

1. **Honeypot** — an offscreen `website` field; a bot that fills it gets a
   fake success and no row.
2. **Field validation** — length/format on every field.
3. **IP rate limit** — two tiers (light pre-gate + strict post-success).
4. **Duplicate email check** — per table.
5. **Insert with the service-role key** — RLS is fully locked down, so the
   anon key in the browser can't read or write the tables.

### Known limitation

`lib/rate-limit.ts` uses in-memory `Map`s — fine on a single Node process, but
each Vercel serverless instance has its own memory. Before real traffic, swap
it for Upstash Redis. The four exported functions are narrow so it's a
one-file change.

## Not included (yet)

- No admin dashboard — use the Supabase Table Editor.
- No confirmation email — plug in Resend later.
- No payment flow — the attendance fee + placement fee are handled off-platform.

---

_Deployed automatically from GitHub via Vercel (littoral-partners folder, branch claude/littoral-partners-website-92c5mi)._
