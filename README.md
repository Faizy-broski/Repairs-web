# FCL Tech Repair: website, bookings and admin

Next.js 15 (App Router) port of the FCL Mobile & Laptop Repairs design, with online repair booking, a staff admin panel, email notifications from `support@fcltechrepair.com`, and customer repair tracking.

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
| `lib/site.ts` | Business details, services, statuses: edit here |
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

## Deploying to Vercel
1. Push this repo to GitHub and import it in Vercel. The framework is detected automatically.
2. Add every variable from `.env.example` (except the `ADMIN_*` seed values) under **Project → Settings → Environment Variables**. Set `NEXT_PUBLIC_SITE_URL=https://fcltechrepair.com`.
3. Run the migrations against the production database once: `DATABASE_URL=<prod url> npm run db:migrate`, then `npm run seed:admin`.
4. Add the domain `fcltechrepair.com` under **Project → Domains**.

When you change the schema later: edit `lib/schema.ts`, run `npm run db:generate`, then `npm run db:migrate`.

## How bookings flow
1. A customer fills in the form under **Book a Repair** and gets a reference such as `FCL-7KQ2MD`.
2. The customer receives a confirmation email with a tracking link, and `support@fcltechrepair.com` receives an alert with an **Open in admin** button.
3. Staff open the booking in `/admin` and can set the status, quote a price, assign a technician and add notes. Ticking **Email the customer** sends a branded status update.
4. The customer checks progress at `/track`. They see only status changes, never internal notes.

Statuses: New → Confirmed → In progress → Awaiting parts → Ready for collection → Completed (or Cancelled).

## Still to do
- Replace the placeholder reviews in `lib/content.ts` with real ones.
- Upload `public/video/how-it-works.mp4` and `public/video/explainer.mp4`. Until then the site shows a "video not added yet" modal.
- Point the social links in `lib/content.ts` (`SOCIAL`) at the real profiles.
