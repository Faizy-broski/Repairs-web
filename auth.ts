import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { authConfig } from "./auth.config";
import { db } from "./lib/db";
import { users } from "./lib/schema";

const loginSchema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1) });

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(raw) {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) throw new CredentialsSignin();
        const [u] = await db().select().from(users).where(eq(users.email, parsed.data.email)).limit(1);
        if (!u || !u.active) throw new CredentialsSignin();
        const ok = await bcrypt.compare(parsed.data.password, u.passwordHash);
        if (!ok) throw new CredentialsSignin();
        return { id: u.id, name: u.name, email: u.email, role: u.role };
      },
    }),
  ],
});

/** Use in server actions/pages: returns the session user or throws. */
export async function requireUser(role?: "admin") {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  // Re-check the DB so deactivated users / role changes take effect immediately, not at JWT expiry.
  const [u] = await db()
    .select({ id: users.id, name: users.name, email: users.email, role: users.role, active: users.active })
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1);
  if (!u || !u.active) throw new Error("Unauthorized");
  if (role && u.role !== role) throw new Error("Forbidden");
  return u;
}
