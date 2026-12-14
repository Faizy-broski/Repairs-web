export const SITE = {
  name: "FCL Tech Repair",
  email: "support@fcltechrepair.com",
  phone: "+44 7415 618514",
  phoneHref: "tel:+447415618514",
  whatsapp: "https://wa.me/447415618514",
  address: "60 Goring Rd, Worthing BN12 4AD, United Kingdom",
  mapLink:
    "https://www.google.com/maps/place/FCL+Tech+Repair+Center+%7C+Phone+Shop+Worthing/@50.8134287,-0.4034987,17z/data=!3m1!4b1!4m6!3m5!1s0x4875a3bd5438dac3:0xb350935317fc3bd5!8m2!3d50.8134287!4d-0.4034987!16s%2Fg%2F11r_wf756x?hl=en-GB",
  mapEmbed:
    "https://maps.google.com/maps?q=FCL%20Tech%20Repair%20Center%2C%2060%20Goring%20Rd%2C%20Worthing%20BN12%204AD&ll=50.8134287,-0.4034987&z=17&output=embed",
};

export const SERVICE_TYPES = [
  "Screen Repair",
  "Battery Replacement",
  "Water Damage Repair",
  "Charging Port Fix",
  "Software Issues",
  "Laptop Repair",
  "Device Unlocking",
  "Buy & Sell",
] as const;

export const DEVICE_TYPES = ["Phone", "Tablet / iPad", "Laptop", "Other"] as const;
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
  ready: "Good news, your device is repaired, tested and ready for collection from 60 Goring Rd, Worthing.",
  completed: "Your repair is complete. Thanks for choosing FCL!",
  cancelled: "Your booking has been cancelled. If this is unexpected, please get in touch.",
};
