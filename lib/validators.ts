import { z } from "zod";
import { CONTACT_PREFS, DEVICE_TYPES, SERVICE_TYPES, STATUSES } from "./site";

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a phone number")
    .max(30)
    .regex(/^[+\d][\d\s()-]+$/, "Please enter a valid phone number"),
  deviceType: z.enum(DEVICE_TYPES, { message: "Select a device type" }),
  brandModel: z.string().trim().min(2, "Tell us the brand and model").max(120),
  serviceType: z.enum(SERVICE_TYPES, { message: "Select a service type" }),
  issue: z.string().trim().min(10, "Please describe the issue (at least 10 characters)").max(2000),
  preferredAt: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v), "Invalid date"),
  contactPref: z.enum(CONTACT_PREFS).default("Phone call"),
  // honeypot — must stay empty
  company: z.string().max(0).optional().or(z.literal("")),
});
export type BookingInput = z.input<typeof bookingSchema>;

export const statusSchema = z.enum(STATUSES);

export const trackSchema = z.object({
  reference: z.string().trim().toUpperCase().regex(/^[A-Z]{2,4}-[A-Z0-9]{6}$/, "Invalid reference"),
  email: z.string().trim().toLowerCase().email(),
});
