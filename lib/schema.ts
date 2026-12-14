import { relations } from "drizzle-orm";
import {
  boolean, index, integer, numeric, pgEnum, pgTable, serial, text, timestamp, uuid, varchar,
} from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["admin", "staff"]);
export const statusEnum = pgEnum("booking_status", [
  "new", "confirmed", "in_progress", "awaiting_parts", "ready", "completed", "cancelled",
]);
export const eventTypeEnum = pgEnum("booking_event_type", ["created", "status_change", "note", "email_sent", "updated"]);
export const sourceEnum = pgEnum("booking_source", ["online", "walk_in", "phone", "other"]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: roleEnum("role").notNull().default("staff"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const bookings = pgTable(
  "bookings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reference: varchar("reference", { length: 12 }).notNull().unique(),
    customerName: varchar("customer_name", { length: 100 }).notNull(),
    email: varchar("email", { length: 200 }), // optional for walk-in / phone bookings added by staff
    phone: varchar("phone", { length: 30 }).notNull(),
    deviceType: varchar("device_type", { length: 40 }).notNull(),
    brandModel: varchar("brand_model", { length: 120 }).notNull(),
    serviceType: varchar("service_type", { length: 60 }).notNull(),
    issue: text("issue").notNull(),
    preferredAt: timestamp("preferred_at", { withTimezone: true }),
    contactPref: varchar("contact_pref", { length: 30 }).notNull().default("Phone call"),
    source: sourceEnum("source").notNull().default("online"),
    status: statusEnum("status").notNull().default("new"),
    quotedPrice: numeric("quoted_price", { precision: 10, scale: 2 }),
    assignedTo: uuid("assigned_to").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("bookings_status_idx").on(t.status), index("bookings_created_idx").on(t.createdAt), index("bookings_email_idx").on(t.email)],
);

export const bookingEvents = pgTable(
  "booking_events",
  {
    id: serial("id").primaryKey(),
    bookingId: uuid("booking_id").notNull().references(() => bookings.id, { onDelete: "cascade" }),
    type: eventTypeEnum("type").notNull(),
    message: text("message").notNull(),
    actorId: uuid("actor_id").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("booking_events_booking_idx").on(t.bookingId)],
);

export const rateLimits = pgTable("rate_limits", {
  key: varchar("key", { length: 120 }).primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull().defaultNow(),
});

export const bookingsRelations = relations(bookings, ({ many, one }) => ({
  events: many(bookingEvents),
  assignee: one(users, { fields: [bookings.assignedTo], references: [users.id] }),
}));
export const bookingEventsRelations = relations(bookingEvents, ({ one }) => ({
  booking: one(bookings, { fields: [bookingEvents.bookingId], references: [bookings.id] }),
  actor: one(users, { fields: [bookingEvents.actorId], references: [users.id] }),
}));

export type Booking = typeof bookings.$inferSelect;
export type User = typeof users.$inferSelect;
