"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const I = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />;

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const p = usePathname();
  const items = [
    { href: "/admin", label: "Dashboard", icon: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>' },
    { href: "/admin/bookings", label: "Bookings", icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>' },
    ...(isAdmin ? [{ href: "/admin/users", label: "Staff", icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>' }] : []),
    { href: "/", label: "View website", icon: '<path d="M7 17 17 7M8 7h9v9"/>' },
  ];
  return (
    <nav className="adm-nav">
      {items.map((i) => {
        const on = i.href === "/admin" ? p === "/admin" : i.href !== "/" && p.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className={on ? "on" : ""} target={i.href === "/" ? "_blank" : undefined}>
            {I(i.icon)}{i.label}
          </Link>
        );
      })}
    </nav>
  );
}
