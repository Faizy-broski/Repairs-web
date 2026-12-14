import { NextResponse, type NextRequest } from "next/server";
import { createElement } from "react";
import BookingReceived from "@/emails/BookingReceived";
import NewBookingAlert from "@/emails/NewBookingAlert";
import { db } from "@/lib/db";
import { sendMail, SHOP_EMAIL } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";
import { newReference } from "@/lib/reference";
import { bookingEvents, bookings } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { ukLocalToDate } from "@/lib/uk-time";
import { bookingSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled → pretend success so bots learn nothing.
    if (body && typeof body.company === "string" && body.company.length > 0) {
      return NextResponse.json({ reference: `${SITE.refPrefix}-000000` });
    }
    const fields: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      (fields[k] ||= []).push(issue.message);
    }
    return NextResponse.json({ error: "Please check the highlighted details.", fields }, { status: 400 });
  }
  const d = parsed.data;

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  try {
    if (!(await rateLimit(`booking:${ip}`, 5, 60 * 60))) {
      return NextResponse.json({ error: `Too many bookings from your connection. Please call us on ${SITE.phone}.` }, { status: 429 });
    }
  } catch (e) {
    console.error("[bookings] rate limit check failed", e);
  }

  const values = {
    customerName: d.name,
    email: d.email,
    phone: d.phone,
    deviceType: d.deviceType,
    brandModel: d.brandModel,
    serviceType: d.serviceType,
    issue: d.issue,
    preferredAt: d.preferredAt ? ukLocalToDate(d.preferredAt) : null,
    contactPref: d.contactPref,
  };

  let row: { id: string; reference: string } | undefined;
  for (let attempt = 0; attempt < 4 && !row; attempt++) {
    try {
      [row] = await db()
        .insert(bookings)
        .values({ ...values, reference: newReference() })
        .returning({ id: bookings.id, reference: bookings.reference });
    } catch (e: unknown) {
      const code = (e as { code?: string; cause?: { code?: string } })?.cause?.code ?? (e as { code?: string })?.code;
      if (code !== "23505") {
        console.error("[bookings] insert failed", e);
        return NextResponse.json({ error: `We couldn't save your booking. Please call us on ${SITE.phone}.` }, { status: 500 });
      }
    }
  }
  if (!row) return NextResponse.json({ error: "Please try again." }, { status: 500 });

  await db().insert(bookingEvents).values({ bookingId: row.id, type: "created", message: "Booking submitted online" });

  // Emails: a failure must not lose the booking.
  const emailData = { ...values, reference: row.reference };
  const results = await Promise.allSettled([
    sendMail({
      to: d.email,
      subject: `Booking ${row.reference} received — ${SITE.name}`,
      react: createElement(BookingReceived, { b: emailData }),
    }),
    sendMail({
      to: SHOP_EMAIL(),
      replyTo: d.email,
      subject: `New booking ${row.reference}: ${d.serviceType} — ${d.brandModel}`,
      react: createElement(NewBookingAlert, { b: emailData, id: row.id }),
    }),
  ]);
  const sent = results.filter((r) => r.status === "fulfilled" && r.value.ok).length;
  const customerEmailed = results[0].status === "fulfilled" && results[0].value.ok;
  results.forEach((r) => r.status === "rejected" && console.error("[bookings] email failed", r.reason));
  if (sent) {
    await db().insert(bookingEvents).values({ bookingId: row.id, type: "email_sent", message: `Confirmation emails sent (${sent}/2)` });
  }

  return NextResponse.json({ reference: row.reference, emailed: customerEmailed }, { status: 201 });
}
