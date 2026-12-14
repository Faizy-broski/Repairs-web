import { Body, Container, Head, Hr, Html, Img, Preview, Section, Text } from "@react-email/components";
import type { ReactNode } from "react";

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || "https://fcltechrepair.com").replace(/\/$/, "");

export const s = {
  h1: { fontSize: "22px", fontWeight: 600, color: "#111318", margin: "0 0 12px" },
  p: { fontSize: "15px", lineHeight: "24px", color: "#3a404b", margin: "0 0 14px" },
  label: { fontSize: "12px", color: "#5b6270", margin: 0, textTransform: "uppercase" as const, letterSpacing: "0.5px" },
  value: { fontSize: "15px", color: "#111318", margin: "2px 0 12px", fontWeight: 500 },
  btn: { background: "#0b5cc4", color: "#fff", padding: "13px 26px", borderRadius: "99px", fontWeight: 600, fontSize: "15px", textDecoration: "none", display: "inline-block" },
  ref: { display: "inline-block", background: "#e4eefb", color: "#063a8c", fontWeight: 700, fontSize: "18px", padding: "8px 18px", borderRadius: "10px", letterSpacing: "1px" },
};

export function Layout({ preview, children }: { preview: string; children: ReactNode }) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ background: "#f3f6fb", fontFamily: "Poppins,Helvetica,Arial,sans-serif", margin: 0, padding: "24px 0" }}>
        <Container style={{ maxWidth: "580px", margin: "0 auto", background: "#fff", borderRadius: "20px", overflow: "hidden", boxShadow: "0 10px 30px rgba(16,40,90,.08)" }}>
          <Section style={{ background: "linear-gradient(110deg,#063a8c,#1673e0,#0b5cc4)", backgroundColor: "#0b5cc4", padding: "22px 32px", textAlign: "center" as const }}>
            <Section style={{ background: "#fff", borderRadius: "14px", display: "inline-block", padding: "8px 18px" }}>
              <Img src={`${siteUrl()}/img/logo.png`} alt="FCL" width="120" style={{ margin: "0 auto" }} />
            </Section>
          </Section>
          <Section style={{ padding: "30px 32px 10px" }}>{children}</Section>
          <Hr style={{ borderColor: "#e6e9ef", margin: "10px 32px" }} />
          <Section style={{ padding: "6px 32px 26px" }}>
            <Text style={{ fontSize: "12px", color: "#5b6270", lineHeight: "20px", margin: 0 }}>
              FCL Tech Repair Center · 60 Goring Rd, Worthing BN12 4AD<br />
              +44 7415 618514 · support@fcltechrepair.com<br />
              Mon–Fri 9–7 · Sat 10–6 · Sun 12–5
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
