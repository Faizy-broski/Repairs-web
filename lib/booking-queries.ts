import "server-only";
import { and, count, desc, eq, gte, ilike, lt, or, type SQL } from "drizzle-orm";
import { db } from "./db";
import { bookings } from "./schema";
import { STATUSES, type BookingStatus } from "./site";

export type BookingFilters = { q?: string; status?: string; service?: string; from?: string; to?: string; page?: string };
export const PAGE_SIZE = 20;

export function bookingWhere(f: BookingFilters) {
  const c: SQL[] = [];
  if (f.q?.trim()) {
    const q = `%${f.q.trim().replace(/[%_]/g, "\\$&")}%`;
    c.push(or(ilike(bookings.reference, q), ilike(bookings.customerName, q), ilike(bookings.email, q), ilike(bookings.phone, q), ilike(bookings.brandModel, q))!);
  }
  if (f.status && (STATUSES as readonly string[]).includes(f.status)) c.push(eq(bookings.status, f.status as BookingStatus));
  if (f.service) c.push(eq(bookings.serviceType, f.service));
  if (f.from && !Number.isNaN(Date.parse(f.from))) c.push(gte(bookings.createdAt, new Date(f.from)));
  if (f.to && !Number.isNaN(Date.parse(f.to))) {
    const end = new Date(f.to);
    end.setDate(end.getDate() + 1);
    c.push(lt(bookings.createdAt, end));
  }
  return c.length ? and(...c) : undefined;
}

export async function listBookings(f: BookingFilters) {
  const page = Math.max(1, Number(f.page) || 1);
  const where = bookingWhere(f);
  const [rows, [{ total }]] = await Promise.all([
    db().select().from(bookings).where(where).orderBy(desc(bookings.createdAt)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
    db().select({ total: count() }).from(bookings).where(where),
  ]);
  return { rows, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}
