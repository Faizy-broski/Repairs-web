"use server";

import { and, asc, eq, inArray } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { bookingEvents, bookings } from "@/lib/schema";
import { SITE, STATUS_LABEL, STATUS_MESSAGE, type BookingStatus } from "@/lib/site";
import { trackSchema } from "@/lib/validators";

export type TrackResult =
  | undefined
  | { error: string }
  | {
      reference: string;
      status: BookingStatus;
      label: string;
      message: string;
      device: string;
      service: string;
      quotedPrice: string | null;
      bookedAt: string;
      history: { message: string; at: string }[];
    };

export async function trackAction(_: TrackResult, form: FormData): Promise<TrackResult> {
  const parsed = trackSchema.safeParse({ reference: form.get("reference"), email: form.get("email") });
  if (!parsed.success) return { error: `Enter your booking reference (e.g. ${SITE.refPrefix}-AB12CD) and the email you booked with.` };

  const ip = ((await headers()).get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (!(await rateLimit(`track:${ip}`, 20, 60 * 15))) return { error: "Too many attempts. Please try again in a few minutes." };

  const { reference, email } = parsed.data;
  const [b] = await db().select().from(bookings).where(and(eq(bookings.reference, reference), eq(bookings.email, email))).limit(1);
  if (!b) return { error: "We couldn't find a booking with that reference and email." };

  // Customers only see status changes, never internal notes.
  const ev = await db()
    .select({ message: bookingEvents.message, at: bookingEvents.createdAt })
    .from(bookingEvents)
    .where(and(eq(bookingEvents.bookingId, b.id), inArray(bookingEvents.type, ["created", "status_change"])))
    .orderBy(asc(bookingEvents.createdAt), asc(bookingEvents.id));

  const fmt = (d: Date) => d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/London" });
  return {
    reference: b.reference,
    status: b.status,
    label: STATUS_LABEL[b.status],
    message: STATUS_MESSAGE[b.status],
    device: `${b.deviceType} · ${b.brandModel}`,
    service: b.serviceType,
    quotedPrice: b.quotedPrice,
    bookedAt: fmt(b.createdAt),
    history: ev.map((e) => ({ message: e.message.replace(/^Status: .* → /, "Status: "), at: fmt(e.at) })),
  };
}
