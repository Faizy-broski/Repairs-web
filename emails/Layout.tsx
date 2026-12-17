import { Body, Container, Head, Hr, Html, Img, Preview, Section, Text } from "@react-email/components";
import type { ReactNode } from "react";
import { BRAND } from "@/lib/brands";
import { LOGO_CID } from "@/lib/email-assets";

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || BRAND.siteUrl).replace(/\/$/, "");

// Email clients don't support CSS variables, so brand colours are inlined.
const c = BRAND.colors;
export const s = {
  h1: { fontSize: "22px", fontWeight: 600, color: "#111318", margin: "0 0 12px" },
  p: { fontSize: "15px", lineHeight: "24px", color: "#3a404b", margin: "0 0 14px" },
  label: { fontSize: "12px", color: "#5b6270", margin: 0, textTransform: "uppercase" as const, letterSpacing: "0.5px" },
  value: { fontSize: "15px", color: "#111318", margin: "2px 0 12px", fontWeight: 500 },
  btn: { background: c.p1, color: "#fff", padding: "13px 26px", borderRadius: "99px", fontWeight: 600, fontSize: "15px", textDecoration: "none", display: "inline-block" },
  ref: { display: "inline-block", background: c.sky, color: c.p2, fontWeight: 700, fontSize: "18px", padding: "8px 18px", borderRadius: "10px", letterSpacing: "1px" },
  accent: c.p1,
  soft: "#f4f5f8",
};

export function Layout({ preview, children }: { preview: string; children: ReactNode }) {
  const onDark = !!BRAND.logoWhite;
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ background: s.soft, fontFamily: "Poppins,Helvetica,Arial,sans-serif", margin: 0, padding: "24px 0" }}>
        <Container style={{ maxWidth: "580px", margin: "0 auto", background: "#fff", borderRadius: "20px", overflow: "hidden", boxShadow: `0 10px 30px rgba(${c.shadowRgb},.08)` }}>
          <Section style={{ background: `linear-gradient(110deg,${c.p2},${c.p3},${c.p1})`, backgroundColor: c.p1, padding: "22px 32px", textAlign: "center" as const }}>
            {onDark ? (
              <Img src={`cid:${LOGO_CID}`} alt={BRAND.short} width="170" style={{ margin: "0 auto" }} />
            ) : (
              <Section style={{ background: "#fff", borderRadius: "14px", display: "inline-block", padding: "8px 18px" }}>
                <Img src={`cid:${LOGO_CID}`} alt={BRAND.short} width="120" style={{ margin: "0 auto" }} />
              </Section>
            )}
          </Section>
          <Section style={{ padding: "30px 32px 10px" }}>{children}</Section>
          <Hr style={{ borderColor: "#e6e9ef", margin: "10px 32px" }} />
          <Section style={{ padding: "6px 32px 26px" }}>
            <Text style={{ fontSize: "12px", color: "#5b6270", lineHeight: "20px", margin: 0 }}>
              {BRAND.name} · {BRAND.street}, {BRAND.town} {BRAND.postcode}<br />
              {BRAND.phone}{BRAND.mobile ? ` · ${BRAND.mobile}` : ""} · {BRAND.email}
              {BRAND.hours ? <><br />{BRAND.hours.join(" · ")}</> : null}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
