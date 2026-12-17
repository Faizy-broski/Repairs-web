import { Button, Text } from "@react-email/components";
import { BRAND } from "@/lib/brands";
import { Layout, s, siteUrl } from "./Layout";

export type BookingEmailData = {
  reference: string;
  customerName: string;
  email: string | null;
  phone: string;
  deviceType: string;
  brandModel: string;
  serviceType: string;
  issue: string;
  preferredAt: Date | null;
  contactPref: string;
};

export const fmtDate = (d: Date | null) =>
  d ? d.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/London" }) : "Any time during opening hours";

export default function BookingReceived({ b }: { b: BookingEmailData }) {
  const first = b.customerName.split(" ")[0];
  return (
    <Layout preview={`Booking ${b.reference} received — ${BRAND.name}`}>
      <Text style={s.h1}>Thanks, {first}! We&apos;ve got your booking.</Text>
      <Text style={s.p}>Your repair request has been received. One of our technicians will contact you by {b.contactPref.toLowerCase()} to confirm the details and give you a quote.</Text>
      <Text style={s.label}>Your booking reference</Text>
      <Text style={{ margin: "6px 0 20px" }}><span style={s.ref}>{b.reference}</span></Text>
      <Text style={s.label}>Device</Text>
      <Text style={s.value}>{b.deviceType} · {b.brandModel}</Text>
      <Text style={s.label}>Service</Text>
      <Text style={s.value}>{b.serviceType}</Text>
      <Text style={s.label}>Preferred drop-off</Text>
      <Text style={s.value}>{fmtDate(b.preferredAt)}</Text>
      <Text style={s.label}>Issue</Text>
      <Text style={{ ...s.value, whiteSpace: "pre-wrap" as const }}>{b.issue}</Text>
      <Button href={`${siteUrl()}/track?ref=${b.reference}`} style={s.btn}>Track your repair</Button>
      <Text style={{ ...s.p, marginTop: "20px" }}>Need it sooner? {BRAND.whatsapp ? "Call or WhatsApp" : "Call"} us on {BRAND.phone}{BRAND.mobile ? ` or ${BRAND.mobile}` : ""}.</Text>
    </Layout>
  );
}
