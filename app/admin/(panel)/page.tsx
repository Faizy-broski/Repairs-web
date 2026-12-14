import { count, desc, gte, sql } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { bookings } from "@/lib/schema";
import { STATUSES, STATUS_LABEL, type BookingStatus } from "@/lib/site";
import { fmt, StatusBadge } from "./StatusBadge";

export default async function Dashboard() {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const weekAgo = new Date(Date.now() - 7 * 864e5);

  const [byStatus, [{ today }], [{ week }], recent, byService] = await Promise.all([
    db().select({ status: bookings.status, n: count() }).from(bookings).groupBy(bookings.status),
    db().select({ today: count() }).from(bookings).where(gte(bookings.createdAt, startOfDay)),
    db().select({ week: count() }).from(bookings).where(gte(bookings.createdAt, weekAgo)),
    db().select().from(bookings).orderBy(desc(bookings.createdAt)).limit(8),
    db().select({ service: bookings.serviceType, n: count() }).from(bookings).groupBy(bookings.serviceType).orderBy(sql`count(*) desc`),
  ]);
  const counts = Object.fromEntries(byStatus.map((r) => [r.status, r.n])) as Partial<Record<BookingStatus, number>>;
  const open = (counts.new ?? 0) + (counts.confirmed ?? 0) + (counts.in_progress ?? 0) + (counts.awaiting_parts ?? 0);
  const maxSvc = Math.max(1, ...byService.map((s) => s.n));

  return (
    <>
      <div className="adm-h">
        <div><h1>Dashboard</h1><p>Repair bookings at a glance</p></div>
        <div className="adm-actions">
          <Link className="adm-btn ghost" href="/admin/bookings?status=new">View new bookings</Link>
          <Link className="adm-btn" href="/admin/bookings/new">+ New booking</Link>
        </div>
      </div>
      <div className="adm-stats">
        <div className="adm-card adm-stat hl"><small>New, awaiting contact</small><b>{counts.new ?? 0}</b></div>
        <div className="adm-card adm-stat"><small>Open repairs</small><b>{open}</b></div>
        <div className="adm-card adm-stat"><small>Ready for collection</small><b>{counts.ready ?? 0}</b></div>
        <div className="adm-card adm-stat"><small>Booked today</small><b>{today}</b></div>
        <div className="adm-card adm-stat"><small>Last 7 days</small><b>{week}</b></div>
      </div>
      <div className="adm-grid2">
        <div className="adm-card">
          <h2>Latest bookings</h2>
          {recent.length === 0 ? (
            <p className="adm-empty">No bookings yet. They&apos;ll appear here as soon as customers book on the website.</p>
          ) : (
            <div className="adm-scroll">
              <table className="adm-table">
                <thead><tr><th>Ref</th><th>Customer</th><th>Device / service</th><th>Status</th><th>Booked</th></tr></thead>
                <tbody>
                  {recent.map((b) => (
                    <tr key={b.id}>
                      <td><Link className="ref" href={`/admin/bookings/${b.id}`}>{b.reference}</Link></td>
                      <td>{b.customerName}<small>{b.phone}</small></td>
                      <td>{b.brandModel}<small>{b.serviceType}</small></td>
                      <td><StatusBadge s={b.status} /></td>
                      <td>{fmt(b.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="adm-stack">
          <div className="adm-card">
            <h2>By status</h2>
            <div style={{ display: "grid", gap: 10 }}>
              {STATUSES.map((s) => (
                <Link key={s} href={`/admin/bookings?status=${s}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <StatusBadge s={s} /><b>{counts[s] ?? 0}</b>
                </Link>
              ))}
            </div>
          </div>
          <div className="adm-card">
            <h2>Popular services</h2>
            {byService.length === 0 ? <p className="adm-empty" style={{ padding: 10 }}>No data yet</p> : (
              <div style={{ display: "grid", gap: 12 }}>
                {byService.map((s) => (
                  <div key={s.service} style={{ fontSize: 13 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span>{s.service}</span><b>{s.n}</b></div>
                    <div style={{ height: 6, background: "#eef2f8", borderRadius: 6 }}>
                      <div style={{ height: "100%", width: `${(s.n / maxSvc) * 100}%`, background: "var(--blue)", borderRadius: 6 }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 20 }}>Statuses: {STATUSES.map((s) => STATUS_LABEL[s]).join(" → ")}</p>
    </>
  );
}
