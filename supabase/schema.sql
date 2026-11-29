-- ============================================================================
-- Affidex Global Talent Bank — Supabase PostgreSQL Schema & Storage Policies
-- Powers both the Android Talent App (mobile/) and Admin Console (admin/)
-- ============================================================================

-- 1. Enable UUID extension
create extension if not exists "uuid-ossp";

-- 2. Talent Profiles Table
create table if not exists public.talent_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  country_code text not null default '+234',
  phone_number text not null,
  country text not null default 'Nigeria',
  city text not null default 'Lagos',
  timezone text not null default 'WAT (UTC+1)',
  track text not null check (track in ('Tech & Engineering', 'Non-Tech & Ops', 'Hybrid')) default 'Tech & Engineering',
  primary_role text not null,
  open_to_roles text[] not null default '{}',
  sectors_worked text[] not null default '{}',
  years_experience integer default 3,
  professional_summary text default '',
  expected_monthly_comp text default '',
  currency text default 'USD',
  linkedin_url text default '',
  portfolio_url text default '',
  cv_file_url text default '',
  cv_file_name text default '',
  vetting_status text not null check (vetting_status in ('Applied', 'Screening', 'Vetted', 'Placed')) default 'Applied',
  vetting_score integer default 0,
  available_for_matching boolean not null default true,
  push_alerts boolean not null default true,
  whatsapp_alerts boolean not null default true,
  email_alerts boolean not null default true,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Supporting Credentials Table (Degrees, ICAN/ACCA, PMP, AWS/Microsoft Certs)
create table if not exists public.talent_credentials (
  id uuid primary key default uuid_generate_v4(),
  talent_id uuid not null references public.talent_profiles(id) on delete cascade,
  title text not null,
  issuer text not null default '',
  credential_ref text default '',
  file_url text not null,
  file_name text not null,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Employer Match Offers Table
create table if not exists public.employer_matches (
  id uuid primary key default uuid_generate_v4(),
  talent_id uuid not null references public.talent_profiles(id) on delete cascade,
  client_label text not null,          -- e.g. 'UK Seed AI Startup ($4.7M backed)'
  client_location text not null,       -- e.g. 'London, UK · WAT Overlap'
  role_title text not null,
  compensation_range text not null,    -- e.g. '$3,200 – $4,000/mo'
  match_percentage integer not null check (match_percentage between 50 and 100),
  role_brief text not null default '',
  talent_response text not null check (talent_response in ('Pending', 'Accepted', 'Declined')) default 'Pending',
  created_at timestamptz not null default now()
);

-- 5. Employer Shortlists Table (72-Hour Delivery Engine)
create table if not exists public.employer_shortlists (
  id uuid primary key default uuid_generate_v4(),
  client_name text not null,
  role_requested text not null,
  talent_ids uuid[] not null default '{}',
  status text not null check (status in ('Draft', 'Dispatched', 'Hired')) default 'Draft',
  created_at timestamptz not null default now()
);

-- 6. Useful Indexes for Instant Admin Filtering
create index if not exists idx_talent_track on public.talent_profiles(track);
create index if not exists idx_talent_country on public.talent_profiles(country);
create index if not exists idx_talent_vetting on public.talent_profiles(vetting_status);
create index if not exists idx_talent_open_roles on public.talent_profiles using gin(open_to_roles);
create index if not exists idx_talent_sectors on public.talent_profiles using gin(sectors_worked);

-- 7. Row Level Security (RLS)
alter table public.talent_profiles enable row level security;
alter table public.talent_credentials enable row level security;
alter table public.employer_matches enable row level security;
alter table public.employer_shortlists enable row level security;

-- Talents can read/update their own profile
create policy "Talents view own profile" on public.talent_profiles
  for select using (auth.uid() = id);
create policy "Talents insert own profile" on public.talent_profiles
  for insert with check (auth.uid() = id);
create policy "Talents update own profile" on public.talent_profiles
  for update using (auth.uid() = id);

-- Admins can view and update all profiles
create policy "Admins full access profiles" on public.talent_profiles
  for all using (
    exists (select 1 from public.talent_profiles p where p.id = auth.uid() and p.is_admin = true)
  );

-- Credentials policies
create policy "Talents manage own credentials" on public.talent_credentials
  for all using (auth.uid() = talent_id);
create policy "Admins view all credentials" on public.talent_credentials
  for select using (
    exists (select 1 from public.talent_profiles p where p.id = auth.uid() and p.is_admin = true)
  );

-- Match offers policies
create policy "Talents view and respond to own matches" on public.employer_matches
  for all using (auth.uid() = talent_id);
create policy "Admins manage all matches" on public.employer_matches
  for all using (
    exists (select 1 from public.talent_profiles p where p.id = auth.uid() and p.is_admin = true)
  );

-- Shortlists policies (Admins only)
create policy "Admins manage shortlists" on public.employer_shortlists
  for all using (
    exists (select 1 from public.talent_profiles p where p.id = auth.uid() and p.is_admin = true)
  );

-- 8. Storage Buckets (CVs & Credentials)
insert into storage.buckets (id, name, public)
values ('talent-cvs', 'talent-cvs', false), ('talent-credentials', 'talent-credentials', false)
on conflict (id) do nothing;
