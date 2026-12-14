import type { NextAuthConfig } from "next-auth";

// Edge-safe config (no DB / bcrypt) shared by middleware and the full auth setup.
export const authConfig = {
  pages: { signIn: "/admin/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLogin = nextUrl.pathname === "/admin/login";
      if (isLogin) return true;
      return !!auth?.user;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
        token.role = (user as { role?: "admin" | "staff" }).role ?? "staff";
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.id as string;
      session.user.role = (token.role as "admin" | "staff") ?? "staff";
      return session;
    },
  },
} satisfies NextAuthConfig;
