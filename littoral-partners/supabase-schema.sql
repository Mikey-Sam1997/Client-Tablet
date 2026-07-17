-- ===================================================================
--  Littoral Partners — Database Schema
-- ===================================================================
--
--  HOW TO RUN THIS
--  ---------------
--  1. Open your project on supabase.com.
--  2. In the left sidebar, click "SQL".
--  3. Click "New query".
--  4. Paste this entire file into the editor.
--  5. Click "Run".
--  You should see "Success. No rows returned."
--
--  WHAT THIS CREATES
--  -----------------
--  Two tables — one per application flow:
--    * sof_candidates — transitioning elite military service members applying.
--    * sof_companies  — employers applying for a seat at an event.
--  Plus helpful indexes and locked-down Row Level Security.
--
--  WHY RLS IS CONFIGURED THIS WAY
--  ------------------------------
--  Row Level Security is ENABLED but NO permissive policies exist. That
--  means the anon key (which ships to the browser) cannot read or write
--  these tables. The Server Actions use the SERVICE ROLE key, which
--  bypasses RLS, to insert rows safely on the server. Even if the anon
--  key leaks, applications stay private.
--
--  REVIEWING APPLICATIONS
--  ----------------------
--  Every new row arrives with verification_status = 'pending'. When you
--  review an applicant, update the row:
--
--    UPDATE public.sof_candidates
--    SET verification_status = 'verified',
--        verification_notes  = 'Confirmed via NSW network 2026-xx-xx'
--    WHERE id = 'the-row-uuid';
--
--  Use 'flagged' for a second look and 'rejected' to keep the row so the
--  same email can't sneak back through the duplicate check.
-- ===================================================================


-- -------------------------------------------------------------------
--  Candidates: transitioning elite military service members
-- -------------------------------------------------------------------
create table if not exists public.sof_candidates (
  id                   uuid primary key default gen_random_uuid(),
  first_name           text not null,
  last_name            text not null,
  email                text not null unique,
  phone                text not null,
  rank                 text not null,
  years_of_service     integer
                       check (years_of_service between 0 and 45),
  transition_timeline  text not null
                       check (transition_timeline in (
                         'Already transitioned', 'Within 6 months',
                         '6–12 months out', '12+ months out'
                       )),
  hiring_timeline      text
                       check (hiring_timeline is null or hiring_timeline in (
                         'Actively looking now', 'Within 1 month',
                         '1–3 months', '3–6 months', 'Just exploring'
                       )),
  preferred_region     text not null
                       check (preferred_region in (
                         'San Diego', 'Virginia Beach', 'Remote'
                       )),
  settle_city_1        text not null,
  settle_city_2        text not null,
  settle_city_3        text not null,
  target_roles         text not null,
  resume_path          text not null,
  linkedin_url         text,
  verification_status  text not null default 'pending'
                       check (verification_status in
                         ('pending', 'verified', 'flagged', 'rejected')),
  verification_notes   text,
  ip_address           text,
  created_at           timestamptz not null default now()
);

comment on table public.sof_candidates is
  'Applications from transitioning elite military service members to attend Littoral Partners events (San Diego pilot). Candidates attend free.';
comment on column public.sof_candidates.resume_path is
  'Object path within the private "resumes" storage bucket. Generate a signed URL to download.';

create index if not exists sof_candidates_email_idx
  on public.sof_candidates (email);
create index if not exists sof_candidates_region_idx
  on public.sof_candidates (preferred_region);
create index if not exists sof_candidates_status_idx
  on public.sof_candidates (verification_status);


-- -------------------------------------------------------------------
--  Companies: employers applying for a seat
-- -------------------------------------------------------------------
create table if not exists public.sof_companies (
  id                   uuid primary key default gen_random_uuid(),
  company_name         text not null,
  contact_first_name   text not null,
  contact_last_name    text not null,
  email                text not null unique,
  job_title            text not null,
  company_url          text,
  company_size         text not null
                       check (company_size in (
                         '1–10', '11–50', '51–200', '201–1,000', '1,000+'
                       )),
  industry             text not null,
  roles_hiring         text,
  preferred_region     text not null
                       check (preferred_region in (
                         'San Diego', 'Virginia Beach', 'Remote'
                       )),
  hiring_volume        text
                       check (hiring_volume is null or hiring_volume in (
                         '1 hire', '2–3 hires', '4–5 hires', '6+ hires'
                       )),
  verification_status  text not null default 'pending'
                       check (verification_status in
                         ('pending', 'verified', 'flagged', 'rejected')),
  verification_notes   text,
  ip_address           text,
  created_at           timestamptz not null default now()
);

comment on table public.sof_companies is
  'Applications from employers wanting a seat at a Littoral Partners event. Attendance fee + placement fee handled off-platform.';

create index if not exists sof_companies_email_idx
  on public.sof_companies (email);
create index if not exists sof_companies_region_idx
  on public.sof_companies (preferred_region);
create index if not exists sof_companies_status_idx
  on public.sof_companies (verification_status);


-- ===================================================================
--  Row Level Security — DENY BY DEFAULT
-- ===================================================================
--  Enabling RLS without any CREATE POLICY means nobody using an anon or
--  authenticated key can read or write these tables. Only the SERVICE
--  ROLE key (server-side only) bypasses RLS. Do not add a permissive
--  policy here — if you build an admin UI later, call Supabase from a
--  server route with the service role key instead.
-- ===================================================================
alter table public.sof_candidates enable row level security;
alter table public.sof_companies  enable row level security;


-- ===================================================================
--  Storage: private "resumes" bucket
-- ===================================================================
--  Candidate resumes are uploaded here by the server action using the
--  service role key. The bucket is PRIVATE (public = false) and no
--  storage.objects policies are added, so the anon key cannot list or
--  download anything. To review a resume, generate a short-lived signed
--  URL from a server context, e.g.:
--
--    supabaseAdmin.storage.from('resumes')
--      .createSignedUrl('<resume_path>', 60)
-- ===================================================================
insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', false)
on conflict (id) do nothing;
