import { BRAND } from "./brands";

/** Active shop (set by NEXT_PUBLIC_BRAND); see lib/brands.ts. */
export const SITE = BRAND;

export const SERVICE_TYPES = BRAND.services as [string, ...string[]];

export const DEVICE_TYPES = ["Phone", "Tablet / iPad", "Laptop / MacBook", "PC", "Games Console", "Other"] as const;
export const CONTACT_PREFS = ["Phone call", "WhatsApp", "Email"] as const;

export const STATUSES = [
  "new",
  "confirmed",
  "in_progress",
  "awaiting_parts",
  "ready",
  "completed",
  "cancelled",
] as const;
export type BookingStatus = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<BookingStatus, string> = {
  new: "New",
  confirmed: "Confirmed",
  in_progress: "In progress",
  awaiting_parts: "Awaiting parts",
  ready: "Ready for collection",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const STATUS_MESSAGE: Record<BookingStatus, string> = {
  new: "We've received your booking and will be in touch shortly.",
  confirmed: "Your booking is confirmed. Bring your device in at your chosen time, or any time during opening hours.",
  in_progress: "Our technicians are working on your device now.",
  awaiting_parts: "We're waiting for a part to arrive for your repair. We'll update you as soon as it's in.",
  ready: `Good news, your device is repaired, tested and ready for collection from ${BRAND.street}, ${BRAND.town}.`,
  completed: `Your repair is complete. Thanks for choosing ${BRAND.short}!`,
  cancelled: "Your booking has been cancelled. If this is unexpected, please get in touch.",
};
