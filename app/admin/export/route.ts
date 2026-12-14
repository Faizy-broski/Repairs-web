import { desc } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { requireUser } from "@/auth";
import { bookingWhere } from "@/lib/booking-queries";
import { db } from "@/lib/db";
import { bookings } from "@/lib/schema";

export const runtime = "nodejs";

const esc = (v: unknown) => {
  let s = v == null ? "" : v instanceof Date ? v.toISOString() : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // block spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(req: NextRequest) {
  try {
    await requireUser();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const f = Object.fromEntries(req.nextUrl.searchParams);
  const rows = await db().select().from(bookings).where(bookingWhere(f)).orderBy(desc(bookings.createdAt)).limit(10000);
  const cols = ["reference", "createdAt", "source", "status", "customerName", "email", "phone", "contactPref", "deviceType", "brandModel", "serviceType", "preferredAt", "quotedPrice", "issue"] as const;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\r\n");
  return new NextResponse("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="fcl-bookings-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
