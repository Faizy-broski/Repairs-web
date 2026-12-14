// Checks the active .env.local: required settings, Neon connection + tables, SMTP login (sends nothing).
// Usage: npm run check:env                      (checks .env.local)
//        npm run check:env -- .env.infinity.local (checks a specific shop's file)
import { config } from "dotenv";
config({ path: process.argv[2] || ".env.local", quiet: true });

import { neon } from "@neondatabase/serverless";
import nodemailer from "nodemailer";

const ok = (m: string) => console.log(`  ✔ ${m}`);
const bad = (m: string) => { console.log(`  ✘ ${m}`); failed = true; };
let failed = false;

async function main() {
  const e = process.env;
  console.log(`\nBrand: ${e.NEXT_PUBLIC_BRAND || "(not set → fcl)"}`);

  console.log("Settings");
  for (const k of ["NEXT_PUBLIC_BRAND", "DATABASE_URL", "AUTH_SECRET", "SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_FROM", "SHOP_NOTIFY_EMAIL"]) {
    if (e[k]) ok(k); else bad(`${k} is empty`);
  }
  if (e.AUTH_SECRET && e.AUTH_SECRET.length < 32) bad("AUTH_SECRET should be at least 32 characters");
  const from = e.MAIL_FROM?.match(/<([^>]+)>/)?.[1] ?? e.MAIL_FROM;
  if (from && e.SMTP_USER && from.toLowerCase() !== e.SMTP_USER.toLowerCase()) {
    bad(`MAIL_FROM address (${from}) differs from SMTP_USER (${e.SMTP_USER}); most hosts reject or spam-flag this`);
  }

  console.log("Database");
  if (e.DATABASE_URL) {
    try {
      const sql = neon(e.DATABASE_URL);
      const [v] = await sql`select current_database() as db, version() as v`;
      ok(`connected to "${v.db}" (${String(v.v).split(" ").slice(0, 2).join(" ")})`);
      const tables = (await sql`select table_name from information_schema.tables where table_schema = 'public'`).map((r) => r.table_name);
      const need = ["users", "bookings", "booking_events", "rate_limits"];
      const missing = need.filter((t) => !tables.includes(t));
      if (missing.length) bad(`tables missing: ${missing.join(", ")}; run npm run db:migrate`);
      else {
        const [c] = await sql`select (select count(*) from users) as users, (select count(*) from users where role = 'admin' and active) as admins, (select count(*) from bookings) as bookings`;
        ok(`tables present: ${c.users} user(s), ${c.admins} active admin(s), ${c.bookings} booking(s)`);
        if (Number(c.admins) === 0) bad("no active admin; run npm run seed:admin");
      }
    } catch (err) {
      bad(`connection failed: ${(err as Error).message}`);
    }
  }

  console.log("SMTP");
  if (e.SMTP_HOST && e.SMTP_USER && e.SMTP_PASS) {
    const port = Number(e.SMTP_PORT || 587);
    try {
      await nodemailer
        .createTransport({ host: e.SMTP_HOST, port, secure: port === 465, auth: { user: e.SMTP_USER, pass: e.SMTP_PASS } })
        .verify();
      ok(`logged in to ${e.SMTP_HOST}:${port} as ${e.SMTP_USER}`);
    } catch (err) {
      bad(`login failed: ${(err as Error).message}`);
    }
  }

  console.log(failed ? "\nSome checks failed.\n" : "\nAll checks passed.\n");
  process.exit(failed ? 1 : 0);
}

main();
