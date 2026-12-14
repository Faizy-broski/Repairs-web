import { BRAND } from "@/lib/brands";
import { logoutAction } from "../actions";
import { getAdmin } from "../session";
import { AdminNav } from "./AdminNav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const me = await getAdmin();
  return (
    <div className="adm">
      <aside className="adm-side">
        <a className="adm-logo" href="/admin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND.logo} alt={BRAND.short} />
          <small>Admin</small>
        </a>
        <AdminNav isAdmin={me.role === "admin"} />
        <div className="adm-me">
          <div><b>{me.name}</b><small>{me.email} · {me.role}</small></div>
          <form action={logoutAction}><button type="submit">Sign out</button></form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
