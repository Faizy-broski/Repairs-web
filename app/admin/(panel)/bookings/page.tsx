import Link from "next/link";
import { listBookings, type BookingFilters } from "@/lib/booking-queries";
import { SERVICE_TYPES, STATUSES, STATUS_LABEL } from "@/lib/site";
import { deleteBookingAction } from "../../actions";
import { ActionButton } from "../../ui/ActionButton";
import { FlashToast } from "../../ui/toast";
import { getAdmin } from "../../session";
import { fmt, StatusBadge } from "../StatusBadge";

export const metadata = { title: "Bookings" };

const SOURCE = { online: "Online", walk_in: "Walk-in", phone: "Phone booking", other: "Added by staff" } as const;

export default async function BookingsPage({ searchParams }: { searchParams: Promise<BookingFilters & { deleted?: string }> }) {
  const me = await getAdmin();
  const { deleted, ...f } = await searchParams;
  const { rows, total, page, pages } = await listBookings(f);
  const qs = (patch: Partial<BookingFilters>) => {
    const p = new URLSearchParams(Object.entries({ ...f, ...patch }).filter(([, v]) => v) as [string, string][]);
    return `?${p.toString()}`;
  };
  const exportQs = new URLSearchParams(Object.entries(f).filter(([k, v]) => v && k !== "page") as [string, string][]).toString();

  return (
    <>
      {deleted && <FlashToast message={`Booking ${deleted} deleted.`} clear={["deleted"]} />}
      <div className="adm-h">
        <div><h1>Bookings</h1><p>{total} booking{total === 1 ? "" : "s"}{f.status ? ` · ${STATUS_LABEL[f.status as keyof typeof STATUS_LABEL] ?? ""}` : ""}</p></div>
        <div className="adm-actions">
          <a className="adm-btn ghost" href={`/admin/export?${exportQs}`}>Export CSV</a>
          <Link className="adm-btn" href="/admin/bookings/new">+ New booking</Link>
        </div>
      </div>
      <div className="adm-card">
        <form className="adm-filters" method="get">
          <input name="q" placeholder="Search ref, name, email, phone, model…" defaultValue={f.q} style={{ flex: "1 1 260px" }} />
          <select name="status" defaultValue={f.status ?? ""}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
          <select name="service" defaultValue={f.service ?? ""}>
            <option value="">All services</option>
            {SERVICE_TYPES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input type="date" name="from" defaultValue={f.from} aria-label="From date" />
          <input type="date" name="to" defaultValue={f.to} aria-label="To date" />
          <button className="adm-btn" type="submit">Filter</button>
          {(f.q || f.status || f.service || f.from || f.to) && <Link className="adm-btn ghost" href="/admin/bookings">Clear</Link>}
        </form>
        {rows.length === 0 ? (
          <p className="adm-empty">No bookings match these filters.</p>
        ) : (
          <div className="adm-scroll">
            <table className="adm-table">
              <thead>
                <tr><th>Ref</th><th>Customer</th><th>Device</th><th>Service</th><th>Preferred drop-off</th><th>Status</th><th>Quote</th><th>Booked</th><th className="adm-act-h">Actions</th></tr>
              </thead>
              <tbody>
                {rows.map((b) => (
                  <tr key={b.id}>
                    <td><Link className="ref" href={`/admin/bookings/${b.id}`}>{b.reference}</Link></td>
                    <td>{b.customerName}{b.email && <small>{b.email}</small>}<small>{b.phone}</small>{b.source !== "online" && <small>{SOURCE[b.source]}</small>}</td>
                    <td>{b.brandModel}<small>{b.deviceType}</small></td>
                    <td>{b.serviceType}</td>
                    <td>{b.preferredAt ? fmt(b.preferredAt) : <small>Any time</small>}</td>
                    <td><StatusBadge s={b.status} /></td>
                    <td>{b.quotedPrice ? `£${b.quotedPrice}` : "—"}</td>
                    <td>{fmt(b.createdAt)}</td>
                    <td>
                      <div className="adm-row-act">
                        <Link className="adm-icon" href={`/admin/bookings/${b.id}`} title="View booking" aria-label={`View booking ${b.reference}`}>
                          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
                        </Link>
                        {me.role === "admin" && (
                          <ActionButton
                            action={deleteBookingAction}
                            fields={{ id: b.id, stay: "1" }}
                            className="adm-icon del"
                            title="Delete booking"
                            aria-label={`Delete booking ${b.reference}`}
                            done={`Booking ${b.reference} deleted.`}
                            confirm={{ title: "Delete this booking?", message: <>Booking <b>{b.reference}</b> for <b>{b.customerName}</b> and its history will be permanently removed. This can&apos;t be undone.</>, confirmLabel: "Delete booking" }}
                          >
                              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" /></svg>
                          </ActionButton>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="adm-pager">
          <span>Page {page} of {pages}</span>
          <div>
            {page > 1 && <Link className="adm-btn ghost" href={qs({ page: String(page - 1) })}>← Prev</Link>}
            {page < pages && <Link className="adm-btn ghost" href={qs({ page: String(page + 1) })}>Next →</Link>}
          </div>
        </div>
      </div>
    </>
  );
}
