# Repair shop website, bookings and admin (multi-brand)

A Next.js 15 (App Router) repair-shop site with online repair booking, a staff admin panel, email notifications and customer repair tracking. One codebase serves several shops:

| Brand | `NEXT_PUBLIC_BRAND` | Domain | Email |
|---|---|---|---|
| FCL Tech Repair Center (Worthing) | `fcl` | fcltechrepair.com | support@fcltechrepair.com |
| Infinity Phones & Vapes (Dudley) | `infinity` | infinityrepairshop.co.uk | support@infinityrepairshop.co.uk |

## Multi-brand setup

```
One GitHub repo
 ├─ Vercel project "fcl"       NEXT_PUBLIC_BRAND=fcl       → Neon database "fcl"
 └─ Vercel project "infinity"  NEXT_PUBLIC_BRAND=infinity  → Neon database "infinity"
```

- **Everything brand-specific is in [`lib/brands.ts`](lib/brands.ts)**: name, contact details, opening hours, social links, colours, logo, services, hero cards and stats. Logos and shop photos live in `public/brands/<id>/`.
- Colours are CSS variables (`--p1`… `--red`, `--flow`, tints) set on `<html>` from the brand palette. The page CSS itself is shared.
- **Separate database per shop.** Bookings, staff logins and references stay isolated, and the code needs no tenant column. Both databases can live in **one Neon project**: under Databases, create `fcl` and `infinity`, then give each Vercel project its own `DATABASE_URL`. Run `npm run db:migrate` and `npm run seed:admin` once for each database.
- **Email:** one Mailchimp Transactional account can send for both. Add each domain under Sending Domains with its own DKIM/SPF records. The "From" address and the shop alert address default from the brand profile; override them with `MAIL_FROM` / `SHOP_NOTIFY_EMAIL` if needed.
- **Adding another shop:** copy a profile in `lib/brands.ts`, add `public/brands/<id>/logo.png`, create a new Vercel project with `NEXT_PUBLIC_BRAND=<id>` and a new Neon database.

### Environment variables per shop

| Where | FCL | Infinity |
|---|---|---|
| Local file (git-ignored) | `.env.fcl.local` | `.env.infinity.local` |
| Vercel | Project "fcl" → Settings → Environment Variables | Project "infinity" → Settings → Environment Variables |

Locally, Next.js only reads `.env.local`, so switch shops with:

```bash
npm run use:fcl        # copies .env.fcl.local → .env.local
npm run use:infinity   # copies .env.infinity.local → .env.local
npm run dev            # restart after switching
```

`npm run db:migrate` and `npm run seed:admin` also use `.env.local`, so switch first, then run them for that shop's database.

`npm run check:env` tests the active shop's settings, database (tables and admin) and SMTP login without sending any email. Add a file name to check a specific shop: `npm run check:env -- .env.infinity.local`.

`npm run test:email -- .env.fcl.local you@example.com` sends a sample booking confirmation through that shop's real SMTP, to test delivery. In Gmail, open it and use **⋮ → Show original** to confirm SPF, DKIM and DMARC say PASS.

On Vercel, paste each file's values into its own project (or use **Import .env** on the Environment Variables page). Change `NEXT_PUBLIC_SITE_URL` to the live domain, and leave out the `ADMIN_*` lines.

**Stack:** Next.js 15 · React 19 · GSAP + ScrollTrigger + Lenis · Neon Postgres + Drizzle ORM · Auth.js v5 (credentials) · Nodemailer over Mailchimp Transactional SMTP · React Email · Vercel

## What's where

| Path | What |
|---|---|
| `app/(site)/page.tsx` | Public one-page site (same sections, CSS and animations as the original artifact) |
| `app/(site)/site.css` | Original artifact CSS, ported verbatim |
| `components/site/*` | One component per section; `BookingForm.tsx` is the booking form |
| `components/anim/SiteAnimations.tsx` | The original GSAP/Lenis script, ported |
| `app/(site)/track` | `/track`: customers check status with reference + email |
| `app/api/bookings/route.ts` | Booking endpoint: validate → save → email customer + shop |
| `app/admin/*` | `/admin`: login, dashboard, bookings list/detail, staff, CSV export |
| `lib/schema.ts` | Database tables (users, bookings, booking_events, rate_limits) |
| `emails/*` | Email templates (confirmation, shop alert, status update) |
| `lib/brands.ts` | **Per-shop details, colours, services, copy: edit here** |
| `lib/site.ts` | Statuses and form options (reads the active brand) |
| `lib/content.ts` | Services, FAQ, process steps, reviews text |

## Local setup

```bash
npm install
cp .env.example .env.local      # then fill in the values (see below)
npm run db:migrate              # create tables in Neon
npm run seed:admin              # create the first admin from ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev                     # http://localhost:3000  ·  admin at /admin
```

### 1. Neon database
1. Create a project at console.neon.tech, or in Vercel go to **Storage → Create → Neon**, which also sets `DATABASE_URL` for you.
2. Copy the **pooled** connection string into `DATABASE_URL`.
3. Run `npm run db:migrate`. Tip: use a Neon **branch** for development and `main` for production.

### 2. Auth
- `AUTH_SECRET`: run `npx auth secret`, or use any random string of 32+ characters.
- `AUTH_TRUST_HOST=true` (needed locally; Vercel sets this automatically).
- `npm run seed:admin` creates or updates the admin user. After that, add staff from **Admin → Staff**.

### 3. Email (Mailchimp Transactional / Mandrill)
1. In Mailchimp go to **Transactional → Settings → Domains**, add `fcltechrepair.com`, and add the **DKIM** and **SPF** DNS records it shows at your domain registrar. Add a DMARC record too (`_dmarc` TXT `v=DMARC1; p=none; rua=mailto:support@fcltechrepair.com`).
2. Go to **Settings → SMTP & API Info** and create an API key.
3. Set these values:
   ```
   SMTP_HOST=smtp.mandrillapp.com
   SMTP_PORT=587
   SMTP_USER=<your Mailchimp Transactional username, shown on that page>
   SMTP_PASS=<the API key>
   MAIL_FROM="FCL Tech Repair <support@fcltechrepair.com>"
   SHOP_NOTIFY_EMAIL=support@fcltechrepair.com
   ```
If SMTP isn't configured, bookings are still saved; emails are skipped and a warning is logged.

**Passwords with `#` or `$`:** in env files an unquoted `#` starts a comment, so the password gets cut short and the server answers `535 Incorrect authentication data`. Wrap the value in single quotes and write each `$` as `\$`, e.g. `SMTP_PASS='ab#cd\$ef'`. On Vercel, paste the password as-is (no quotes or escaping). Run `npm run check:env -- <file>` to confirm the login.

## Deploying to Vercel
1. Push this repo to GitHub and import it in Vercel. The framework is detected automatically.
2. Add every variable from `.env.example` (except the `ADMIN_*` seed values) under **Project → Settings → Environment Variables**. Set `NEXT_PUBLIC_SITE_URL=https://fcltechrepair.com`.
3. Run the migrations against the production database once: `DATABASE_URL=<prod url> npm run db:migrate`, then `npm run seed:admin`.
4. Add the domain `fcltechrepair.com` under **Project → Domains**.

When you change the schema later: edit `lib/schema.ts`, run `npm run db:generate`, then run `npm run db:migrate` **for each shop** (`npm run use:fcl`, then `npm run use:infinity`).

## How bookings flow
1. A customer fills in the form under **Book a Repair** and gets a reference such as `FCL-7KQ2MD`.
2. The customer receives a confirmation email with a tracking link, and `support@fcltechrepair.com` receives an alert with an **Open in admin** button.
3. Staff open the booking in `/admin` and can set the status, quote a price, assign a technician and add notes. Ticking **Email the customer** sends a branded status update.
4. The customer checks progress at `/track`. They see only status changes, never internal notes.

Staff can also add walk-in and phone bookings from **Admin → Bookings → + New booking**. Email is optional for these; with an email, the customer can get a confirmation and use `/track`.

Statuses: New → Confirmed → In progress → Awaiting parts → Ready for collection → Completed (or Cancelled).

## Still to do
- **Infinity:** opening hours, Facebook/Instagram URLs, a real shop photo (`public/brands/infinity/shop.jpg` is a placeholder), real stats, and a WhatsApp number if they use one (all marked `TODO` in `lib/brands.ts`).
- Replace the placeholder reviews in `lib/content.ts` with real ones.
- Upload `public/video/how-it-works.mp4` and `public/video/explainer.mp4`. Until then the site shows a "video not added yet" modal.
- Point the social links in `lib/brands.ts` (`social`) at the real profiles for each shop.
