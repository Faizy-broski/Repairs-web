import { Button, Text } from "@react-email/components";
import { STATUS_LABEL, STATUS_MESSAGE, type BookingStatus } from "@/lib/site";
import { Layout, s, siteUrl } from "./Layout";

export default function StatusUpdate({
  reference, customerName, status, note, quotedPrice,
}: { reference: string; customerName: string; status: BookingStatus; note?: string; quotedPrice?: string | null }) {
  return (
    <Layout preview={`${reference}: ${STATUS_LABEL[status]}`}>
      <Text style={s.h1}>Hi {customerName.split(" ")[0]}, here&apos;s an update on your repair</Text>
      <Text style={s.label}>Booking</Text>
      <Text style={{ margin: "6px 0 16px" }}><span style={s.ref}>{reference}</span></Text>
      <Text style={s.label}>Status</Text>
      <Text style={{ ...s.value, color: "#0b5cc4", fontSize: "18px" }}>{STATUS_LABEL[status]}</Text>
      <Text style={s.p}>{STATUS_MESSAGE[status]}</Text>
      {quotedPrice ? (<><Text style={s.label}>Quoted price</Text><Text style={s.value}>£{quotedPrice}</Text></>) : null}
      {note ? <Text style={{ ...s.p, background: "#f3f6fb", padding: "14px 16px", borderRadius: "12px", whiteSpace: "pre-wrap" as const }}>{note}</Text> : null}
      <Button href={`${siteUrl()}/track?ref=${reference}`} style={s.btn}>View booking</Button>
    </Layout>
  );
}
