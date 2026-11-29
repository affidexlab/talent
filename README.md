# Affidex Talent Bank — Android App & Admin Console

Official Talent Bank ecosystem powering **[affidexglobal.com](https://affidexglobal.com)** — enabling Tech and Non-Tech professionals across Nigeria and Africa to register, upload CVs and supporting credentials, get vetted, and match directly with UK, European, MENA, and North American startups.

---

## Repository Structure

```
affidex-talent/
├── mobile/      # React Native (Expo) Android App (Google Play Store .aab ready)
├── admin/       # Next.js + Tailwind Admin Console (Vetting Queue & 72h Shortlist Builder)
└── supabase/    # PostgreSQL schema, Storage buckets & Row Level Security (RLS)
```

---

## Key Features Built

### 1. Android Talent App (`mobile/`) — 9 Complete Screens
1. **Animated Splash & Onboarding** — Real African developer coding backdrop, official Affidex Global logo inside dual animated pulse rings, floating role/match pills, and an auto-cycling 3-slide carousel.
2. **Sign In (Login)** — Email or phone + password with show/hide toggle and direct recovery link.
3. **Forgot Password** — 6-digit email OTP verification and instant password reset.
4. **Registration Step 1 (Identity & Contact)** — Full legal name, email, WhatsApp-ready phone with African country code picker (`+234 NG`, `+233 GH`, `+254 KE`, `+27 ZA`, `+250 RW`, `+20 EG`), city, and timezone (`WAT UTC+1`).
5. **Registration Step 2 (Roles, Professional Summary & Sectors)** — Searchable directory of **78+ roles** (**42 Tech & Engineering** + **36 Non-Tech & Ops** including Product Managers, Project Managers, Chartered Accountants/FinOps, Ops, CX, Growth), **400-char Professional Summary**, and **14 industry sectors**.
6. **Registration Step 3 (CV & Credentials Vault)** — Native PDF/DOCX CV upload (`expo-document-picker`), supporting credentials uploader (ICAN/ACCA, PMP, Microsoft/AWS, Degrees), and LinkedIn/GitHub/Portfolio links.
7. **Talent Home & Vetting Hub** — Animated SVG Vetting Ring (`Applied → 70% Hands-On Screened → Vetted Bank ✓`), bio summary, and live employer match notifications.
8. **Employer Match Offers** — Curated `affidexglobal.com` client opportunities with Match % badges, USD/GBP/EUR ranges, and 1-tap `Accept Interview`.
9. **Profile, Availability & Play Store Controls** — Availability toggle, Push/WhatsApp/Email alert switches, NDPA 2023 notice, and Google Play-compliant **Delete Account & Data** flow directing users to `mailto:hello@affidexglobal.com`.

### 2. Affidex Admin Console (`admin/`) — 3 Command Center Views
1. **Talent Bank Overview** — Live KPIs, Tech vs Non-Tech split, and African geographic coverage.
2. **Search, Filter & Vetting Queue** — Filter by Track, Role, Sector, Country, and Status; inspect candidate Bio, Phone, Email, CV, and Credentials in a slide-over drawer; approve into the Vetted Talent Bank.
3. **1-Click 72h Employer Shortlist Builder** — Select 3 vetted candidates for any client brief, export a branded shortlist, and dispatch Match Offer alerts to the talents' Android app.

---

## Quick Start

### 1. Database Setup (Supabase)
1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run `supabase/schema.sql`.
3. Copy your `Project URL` and `anon public` key into `mobile/.env` and `admin/.env.local` (both apps also run in rich **Demo Mode** out of the box if env vars are not set yet).

### 2. Run & Build Android App for Google Play Store (`mobile/`)
```bash
cd mobile
npm install
npx expo start
```
To generate a production **Google Play Store `.aab` (Android App Bundle)**:
```bash
npm install -g eas-cli
eas login
eas build --platform android --profile production
```
Upload the generated `.aab` directly to **Google Play Console**.

### 3. Run & Deploy Admin Console (`admin/`)
```bash
cd admin
npm install
npm run dev
```
Deploy `admin/` to **Vercel** in 1 click (set `Root Directory` to `admin` and add `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
