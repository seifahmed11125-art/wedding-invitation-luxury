# Wedding Invitation CMS

A **premium, production-ready wedding invitation CMS** built with Next.js 16, featuring a cinematic guest-facing invitation page and a full password-protected admin dashboard for non-technical clients.

## Features

### Guest-Facing Invitation
- Cinematic intro animation with "Open Invitation" reveal
- Parallax hero section with couple names and wedding date
- Live countdown timer
- Event details card
- Interactive location section with Google Maps integration
- Dynamic photo gallery
- Confetti closing animation
- Ambient background music player

### Admin CMS Dashboard
- **Overview** — Quick status and basic info editing
- **Hero Section** — Edit names, date, background image (with upload), overlay intensity
- **Countdown** — Set wedding date/time
- **Event Details** — Ceremony time, venue, dress code
- **Location** — Venue details, Google Maps link, map preview image upload
- **Gallery** — **Drag & drop upload** via UploadThing, **drag & drop reordering** with dnd-kit, delete
- **Closing Message** — Customize thank-you text
- **Settings** — SEO, music, colors (with color picker), OpenGraph image, favicon

### Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL via Prisma 7 ORM
- **Auth:** NextAuth v5 (Credentials)
- **UI:** Tailwind CSS v4, Radix UI, Framer Motion
- **Uploads:** UploadThing
- **Drag & Drop:** @dnd-kit
- **Toasts:** Sonner

## Prerequisites

- Node.js 20+
- A hosted PostgreSQL database (Neon or Supabase — both offer free tiers)
- UploadThing account (for image uploads)

## Quick Start

### 1. Clone & Install

```bash
git clone <repo-url> wedding-invitation
cd wedding-invitation
npm install
```

### 2. Set up a hosted database

Choose one:

**Neon (recommended)** — Go to https://neon.tech, sign up, create a project, and copy the connection string from the dashboard.

**Supabase** — Go to https://supabase.com, create a project, and copy the connection string from Project Settings → Database.

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and paste your hosted database URL into `DATABASE_URL`. It should look like:

```
DATABASE_URL="postgresql://user:password@ep-example-123456.us-east-2.aws.neon.tech/wedding_db?sslmode=require"
```

Also fill in `AUTH_SECRET`, `UPLOADTHING_TOKEN`, and optionally `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

### 4. Apply migrations & seed

```bash
npx prisma migrate dev --name init
npm run db:seed
```

### 5. Start the dev server

```bash
npm run dev
```

- **Invitation page:** http://localhost:3000
- **Admin dashboard:** http://localhost:3000/admin/login
- **Login credentials:** `admin@wedding.com` / `SecurePassword123!` (or whatever you set in `.env`)

## Deployment

### Vercel (Recommended)

1. Push the code to a GitHub repository
2. Import the repo in Vercel
3. Add all environment variables in the Vercel dashboard
4. Deploy — the database is already live, so no local setup needed

### Production Checklist

- [ ] Set `AUTH_SECRET` to a strong random value
- [ ] Set `NEXTAUTH_URL` to your production domain (e.g. `https://your-domain.com`)
- [ ] Change admin credentials via `ADMIN_EMAIL` / `ADMIN_PASSWORD`
- [ ] Set a real `UPLOADTHING_TOKEN`
- [ ] Ensure your hosted database has connection pooling enabled (recommended for serverless)

## Project Structure

```
src/
├── app/
│   ├── admin/          # Admin dashboard pages
│   │   ├── login/      # Login page
│   │   ├── hero/       # Hero section editor
│   │   ├── countdown/  # Countdown editor
│   │   ├── details/    # Event details editor
│   │   ├── location/   # Location editor
│   │   ├── gallery/    # Gallery manager with upload
│   │   ├── closing/    # Closing message editor
│   │   └── settings/   # Global settings
│   ├── api/            # API routes
│   │   ├── auth/       # NextAuth handler
│   │   ├── data/       # Wedding data API
│   │   ├── gallery/    # Gallery CRUD APIs
│   │   └── uploadthing/# UploadThing handler
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main invitation page
├── components/
│   ├── sections/       # Invitation page sections
│   └── ui/             # Reusable UI components
└── lib/
    ├── actions.ts      # Server actions
    ├── auth.ts         # NextAuth config
    ├── data.ts         # Data fetching
    ├── prisma.ts       # Prisma client
    ├── uploadthing.ts  # UploadThing config
    ├── utils.ts        # Utilities
    └── wedding-context.tsx  # Wedding data context
```

## Admin Dashboard Sections

| Page | Description |
|---|---|
| `/admin` | Overview — quick status, couple names |
| `/admin/hero` | Hero background, names, date, location, overlay |
| `/admin/countdown` | Countdown title and target date |
| `/admin/details` | Ceremony time, venue, dress code |
| `/admin/location` | Venue details, map URL, preview image |
| `/admin/gallery` | Upload, reorder, delete photos |
| `/admin/closing` | Closing message and footer text |
| `/admin/settings` | SEO, music, colors, typography, favicon |

## Image Upload

The CMS uses **UploadThing** for image management:
- **Hero background** — Upload via the hero section editor
- **Gallery photos** — Upload via the gallery manager (drag & drop support)
- **Map preview** — Upload via location section editor
- **Favicon / OG Image** — Upload via settings

Uploaded images are automatically optimized and served via UploadThing's CDN.
