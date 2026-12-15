"use server";

import bcrypt from "bcryptjs";
import { and, eq, ne } from "drizzle-orm";
import { AuthError } from "next-auth";
import { revalidatePath } from "next/cache";
import { createElement } from "react";
import { z } from "zod";
import { requireUser, signIn, signOut } from "@/auth";
import BookingReceived from "@/emails/BookingReceived";
import StatusUpdate from "@/emails/StatusUpdate";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mailer";
import { bookingEvents, bookings, users } from "@/lib/schema";
import { SITE, STATUS_LABEL } from "@/lib/site";
import { newReference } from "@/lib/reference";
import { ukLocalToDate } from "@/lib/uk-time";
import { adminBookingSchema, statusSchema } from "@/lib/validators";
import { redirect } from "next/navigation";

export type ActionState = { ok?: string; error?: string } | undefined;

/* ---------- auth ---------- */

export async function loginAction(_: ActionState, form: FormData): Promise<ActionState> {
  try {
    await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirectTo: (form.get("next") as string)?.startsWith("/admin") ? (form.get("next") as string) : "/admin",
    });
  } catch (e) {
    if (e instanceof AuthError) return { error: "Incorrect email or password." };
    throw e; // NEXT_REDIRECT
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}

/* ---------- bookings ---------- */

const updateSchema = z.object({
  id: z.string().uuid(),
  status: statusSchema,
  quotedPrice: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || /^\d{1,7}(\.\d{1,2})?$/.test(v), "Price must be a number, e.g. 79.99"),
  assignedTo: z
    .string()
    .optional()
    .transform((v) => (v ? v : null)),
  note: z.string().trim().max(2000).optional(),
  notify: z.string().optional(),
});

export async function updateBookingAction(_: ActionState, form: FormData): Promise<ActionState> {
  const user = await requireUser();
  const parsed = updateSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  const { id, status, quotedPrice, assignedTo, note, notify } = parsed.data;

  const [b] = await db().select().from(bookings).where(eq(bookings.id, id)).limit(1);
  if (!b) return { error: "Booking not found" };

  const events: (typeof bookingEvents.$inferInsert)[] = [];
  if (b.status !== status) {
    events.push({ bookingId: id, type: "status_change", actorId: user.id, message: `Status: ${STATUS_LABEL[b.status]} → ${STATUS_LABEL[status]}` });
  }
  const oldPrice = b.quotedPrice ? Number(b.quotedPrice).toFixed(2) : null;
  const newPrice = quotedPrice ? Number(quotedPrice).toFixed(2) : null;
  if (oldPrice !== newPrice) {
    events.push({ bookingId: id, type: "updated", actorId: user.id, message: newPrice ? `Quoted price set to £${newPrice}` : "Quoted price cleared" });
  }
  if ((b.assignedTo ?? null) !== assignedTo) {
    events.push({ bookingId: id, type: "updated", actorId: user.id, message: assignedTo ? "Technician assigned" : "Technician unassigned" });
  }
  if (note) events.push({ bookingId: id, type: "note", actorId: user.id, message: note });

  await db()
    .update(bookings)
    .set({ status, quotedPrice: newPrice, assignedTo, updatedAt: new Date() })
    .where(eq(bookings.id, id));

  let emailMsg = "";
  if (notify === "on" && !b.email) emailMsg = " (No email on file, so the customer wasn't emailed.)";
  if (notify === "on" && b.email) {
    try {
      const r = await sendMail({
        to: b.email,
        subject: `${b.reference}: ${STATUS_LABEL[status]} — ${SITE.name}`,
        react: createElement(StatusUpdate, { reference: b.reference, customerName: b.customerName, status, note, quotedPrice: newPrice }),
      });
      if (r.ok) {
        events.push({ bookingId: id, type: "email_sent", actorId: user.id, message: `Customer emailed: ${STATUS_LABEL[status]}` });
        emailMsg = " Customer emailed.";
      } else emailMsg = " (Email skipped: SMTP not configured.)";
    } catch (e) {
      console.error("[admin] status email failed", e);
      emailMsg = " (Email failed to send.)";
    }
  }
  if (events.length) await db().insert(bookingEvents).values(events);

  revalidatePath(`/admin/bookings/${id}`);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
  return { ok: "Saved." + emailMsg };
}

export async function deleteBookingAction(form: FormData) {
  await requireUser("admin");
  const id = z.string().uuid().parse(form.get("id"));
  const [gone] = await db().delete(bookings).where(eq(bookings.id, id)).returning({ reference: bookings.reference });
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
  // From the list we stay put (keeps filters/page); from the detail page the booking is gone, so go back to the list.
  if (form.get("stay") !== "1") redirect(`/admin/bookings?deleted=${encodeURIComponent(gone?.reference ?? "")}`);
}

const SOURCE_LABEL = { walk_in: "walk-in", phone: "phone", other: "staff" } as const;

export async function createBookingAction(_: ActionState, form: FormData): Promise<ActionState> {
  const user = await requireUser();
  const parsed = adminBookingSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  const d = parsed.data;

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
    source: d.source,
    status: d.status,
    quotedPrice: d.quotedPrice ? Number(d.quotedPrice).toFixed(2) : null,
    assignedTo: d.assignedTo,
  };

  let row: { id: string; reference: string } | undefined;
  for (let attempt = 0; attempt < 4 && !row; attempt++) {
    try {
      [row] = await db().insert(bookings).values({ ...values, reference: newReference() }).returning({ id: bookings.id, reference: bookings.reference });
    } catch (e: unknown) {
      const code = (e as { cause?: { code?: string } })?.cause?.code ?? (e as { code?: string })?.code;
      if (code !== "23505") {
        console.error("[admin] create booking failed", e);
        return { error: "Couldn't save the booking. Please try again." };
      }
    }
  }
  if (!row) return { error: "Couldn't save the booking. Please try again." };

  const events: (typeof bookingEvents.$inferInsert)[] = [
    { bookingId: row.id, type: "created", actorId: user.id, message: `Booking added in admin (${SOURCE_LABEL[d.source]}) by ${user.name}` },
  ];
  if (d.status !== "new") events.push({ bookingId: row.id, type: "status_change", actorId: user.id, message: `Status: ${STATUS_LABEL[d.status]}` });
  if (values.quotedPrice) events.push({ bookingId: row.id, type: "updated", actorId: user.id, message: `Quoted price set to £${values.quotedPrice}` });

  if (d.notify === "on" && d.email) {
    try {
      const r = await sendMail({
        to: d.email,
        subject: `Booking ${row.reference} confirmed — ${SITE.name}`,
        react: createElement(BookingReceived, { b: { ...values, email: d.email, reference: row.reference } }),
      });
      if (r.ok) events.push({ bookingId: row.id, type: "email_sent", actorId: user.id, message: "Booking confirmation emailed to customer" });
    } catch (e) {
      console.error("[admin] confirmation email failed", e);
    }
  }
  await db().insert(bookingEvents).values(events);

  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
  redirect(`/admin/bookings/${row.id}?created=1`);
}

/* ---------- users ---------- */

const newUserSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(10, "Password must be at least 10 characters"),
  role: z.enum(["admin", "staff"]),
});

export async function createUserAction(_: ActionState, form: FormData): Promise<ActionState> {
  await requireUser("admin");
  const parsed = newUserSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  const { name, email, password, role } = parsed.data;
  const exists = await db().select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
  if (exists.length) return { error: "A user with that email already exists." };
  await db().insert(users).values({ name, email, role, passwordHash: await bcrypt.hash(password, 12) });
  revalidatePath("/admin/users");
  return { ok: `${name} added.` };
}

export async function toggleUserAction(form: FormData) {
  const me = await requireUser("admin");
  const id = z.string().uuid().parse(form.get("id"));
  if (id === me.id) return; // never lock yourself out
  const [u] = await db().select({ active: users.active }).from(users).where(and(eq(users.id, id), ne(users.id, me.id))).limit(1);
  if (!u) return;
  await db().update(users).set({ active: !u.active }).where(eq(users.id, id));
  revalidatePath("/admin/users");
}

export async function deleteUserAction(form: FormData) {
  const me = await requireUser("admin");
  const id = z.string().uuid().parse(form.get("id"));
  if (id === me.id) return; // never delete yourself; you stay as at least one admin
  // Bookings assigned to them and timeline entries they made are kept (their links become empty).
  await db().delete(users).where(and(eq(users.id, id), ne(users.id, me.id)));
  revalidatePath("/admin/users");
}

export async function resetPasswordAction(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireUser();
  const pw = String(form.get("password") || "");
  if (pw.length < 10) return { error: "Password must be at least 10 characters" };
  await db().update(users).set({ passwordHash: await bcrypt.hash(pw, 12) }).where(eq(users.id, me.id));
  return { ok: "Password updated." };
}
