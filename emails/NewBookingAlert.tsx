import { Button, Text } from "@react-email/components";
import { fmtDate, type BookingEmailData } from "./BookingReceived";
import { Layout, s, siteUrl } from "./Layout";

export default function NewBookingAlert({ b, id }: { b: BookingEmailData; id: string }) {
  return (
    <Layout preview={`New booking ${b.reference}: ${b.serviceType} — ${b.brandModel}`}>
      <Text style={s.h1}>New repair booking · {b.reference}</Text>
      <Text style={s.label}>Customer</Text>
      <Text style={s.value}>{b.customerName}<br />{b.email ?? "No email"}<br />{b.phone} (prefers {b.contactPref.toLowerCase()})</Text>
      <Text style={s.label}>Device</Text>
      <Text style={s.value}>{b.deviceType} · {b.brandModel}</Text>
      <Text style={s.label}>Service</Text>
      <Text style={s.value}>{b.serviceType}</Text>
      <Text style={s.label}>Preferred drop-off</Text>
      <Text style={s.value}>{fmtDate(b.preferredAt)}</Text>
      <Text style={s.label}>Issue</Text>
      <Text style={{ ...s.value, whiteSpace: "pre-wrap" as const }}>{b.issue}</Text>
      <Button href={`${siteUrl()}/admin/bookings/${id}`} style={s.btn}>Open in admin</Button>
    </Layout>
  );
}
