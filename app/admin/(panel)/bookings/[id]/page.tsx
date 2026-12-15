import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { bookingEvents, bookings, users } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { deleteBookingAction } from "../../../actions";
import { ActionButton } from "../../../ui/ActionButton";
import { FlashToast } from "../../../ui/toast";
import { getAdmin } from "../../../session";
import { fmt, StatusBadge } from "../../StatusBadge";
import { UpdateForm } from "./UpdateForm";

const SOURCE = { online: "Online booking", walk_in: "Walk-in", phone: "Phone booking", other: "Added by staff" } as const;

export default async function BookingDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  const { id } = await params;
  const { created } = await searchParams;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const me = await getAdmin();

  const [b] = await db().select().from(bookings).where(eq(bookings.id, id)).limit(1);
  if (!b) notFound();
  const [events, staff] = await Promise.all([
    db()
      .select({ id: bookingEvents.id, type: bookingEvents.type, message: bookingEvents.message, createdAt: bookingEvents.createdAt, actor: users.name })
      .from(bookingEvents)
      .leftJoin(users, eq(users.id, bookingEvents.actorId))
      .where(eq(bookingEvents.bookingId, id))
      .orderBy(asc(bookingEvents.createdAt), asc(bookingEvents.id)),
    db().select({ id: users.id, name: users.name }).from(users).where(eq(users.active, true)),
  ]);
  const tel = b.phone.replace(/[^\d+]/g, "");
  const wa = tel.replace(/^\+/, "").replace(/^0/, "44");

  return (
    <>
      <Link className="adm-back" href="/admin/bookings">← All bookings</Link>
      {created && (
        <FlashToast
          message={`Booking ${b.reference} created.${b.email ? "" : " No email given: give the customer this reference."}`}
          ms={b.email ? 4000 : 8000}
          clear={["created"]}
        />
      )}
      <div className="adm-h">
        <div>
          <h1>{b.reference} <StatusBadge s={b.status} /></h1>
          <p>Booked {fmt(b.createdAt)} · last updated {fmt(b.updatedAt)}</p>
        </div>
        <div className="adm-actions">
          <a className="adm-btn ghost" href={`tel:${tel}`}>Call</a>
          <a className="adm-btn ghost" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          {b.email && <a className="adm-btn ghost" href={`mailto:${b.email}?subject=${encodeURIComponent(`Your repair ${b.reference}`)}&cc=${SITE.email}`}>Email</a>}
        </div>
      </div>
      <div className="adm-grid2">
        <div className="adm-stack">
          <div className="adm-card">
            <h2>Customer &amp; device</h2>
            <dl className="adm-kv">
              <dt>Name</dt><dd>{b.customerName}</dd>
              <dt>Email</dt><dd>{b.email ? <a href={`mailto:${b.email}`}>{b.email}</a> : "Not given"}</dd>
              <dt>Phone</dt><dd><a href={`tel:${tel}`}>{b.phone}</a></dd>
              <dt>Prefers</dt><dd>{b.contactPref}</dd>
              <dt>Source</dt><dd>{SOURCE[b.source]}</dd>
              <dt>Device</dt><dd>{b.deviceType} · {b.brandModel}</dd>
              <dt>Service</dt><dd>{b.serviceType}</dd>
              <dt>Drop-off</dt><dd>{b.preferredAt ? fmt(b.preferredAt) : "Any time during opening hours"}</dd>
              <dt>Quote</dt><dd>{b.quotedPrice ? `£${b.quotedPrice}` : "Not quoted yet"}</dd>
            </dl>
            <p className="adm-issue">{b.issue}</p>
          </div>
          <div className="adm-card">
            <h2>Timeline</h2>
            <ul className="adm-tl">
              {events.map((e) => (
                <li key={e.id} className={e.type}>
                  <span style={{ whiteSpace: "pre-wrap" }}>{e.message}</span>
                  <small>{fmt(e.createdAt)}{e.actor ? ` · ${e.actor}` : ""}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="adm-stack">
          <div className="adm-card">
            <h2>Update booking</h2>
            <UpdateForm
              id={b.id}
              status={b.status}
              quotedPrice={b.quotedPrice ?? ""}
              assignedTo={b.assignedTo ?? ""}
              staff={staff}
            />
          </div>
          {me.role === "admin" && (
            <div className="adm-card">
              <h2>Danger zone</h2>
              <ActionButton
                action={deleteBookingAction}
                fields={{ id: b.id }}
                className="adm-btn danger"
                confirm={{ title: "Delete this booking?", message: <>Booking <b>{b.reference}</b> for <b>{b.customerName}</b> and its history will be permanently removed. This can&apos;t be undone.</>, confirmLabel: "Delete booking" }}
              >
                Delete booking permanently
              </ActionButton>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
