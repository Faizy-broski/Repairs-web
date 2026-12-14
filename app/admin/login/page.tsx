import { BRAND } from "@/lib/brands";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Admin sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const session = await auth();
  if (session?.user) redirect("/admin");
  const { callbackUrl } = await searchParams;
  let next = "/admin";
  try {
    if (callbackUrl) {
      const u = new URL(callbackUrl, "http://x");
      if (u.pathname.startsWith("/admin")) next = u.pathname + u.search;
    }
  } catch {}
  return (
    <div className="login">
      <div className="login-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BRAND.logo} alt={BRAND.short} />
        <h1>Staff sign in</h1>
        <p>Manage repair bookings for {BRAND.name}</p>
        <LoginForm next={next} />
      </div>
    </div>
  );
}
