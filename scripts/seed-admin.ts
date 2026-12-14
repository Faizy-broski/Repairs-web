import { config } from "dotenv";
config({ path: ".env.local" });
config();

import bcrypt from "bcryptjs";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { users } from "../lib/schema";

async function main() {
  const { DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
  if (!DATABASE_URL) throw new Error("DATABASE_URL missing");
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local");
  if (ADMIN_PASSWORD.length < 10) throw new Error("ADMIN_PASSWORD must be at least 10 characters");
  const db = drizzle(neon(DATABASE_URL));
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await db
    .insert(users)
    .values({ name: ADMIN_NAME || "Shop Admin", email: ADMIN_EMAIL.toLowerCase(), passwordHash, role: "admin" })
    .onConflictDoUpdate({ target: users.email, set: { passwordHash, role: "admin", active: true } });
  console.log(`Admin ready: ${ADMIN_EMAIL}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
