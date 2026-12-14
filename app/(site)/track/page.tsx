import Link from "next/link";
import { SITE } from "@/lib/site";
import { TrackForm } from "./TrackForm";

export const metadata = { title: "Track your repair" };

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  return (
    <section className="contact trk">
      <div className="ellipse" style={{ transform: "none" }} />
      <div className="wrap">
        <Link href="/" className="trk-logo" aria-label={`${SITE.short} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE.logo} alt={SITE.short} />
        </Link>
        <div className="sec-h">
          <span className="tag">Repair Tracking</span>
          <h2>Track Your <span style={{ color: "#fff" }}>Repair</span></h2>
          <p>Enter the booking reference from your confirmation email to see the latest status of your device.</p>
        </div>
        <div className="trk-box">
          <TrackForm initialRef={(ref || "").toUpperCase().slice(0, 10)} />
          <p className="trk-help">Questions? Call <a href={SITE.phoneHref}>{SITE.phone}</a> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. <Link href="/">← Back to website</Link></p>
        </div>
      </div>
    </section>
  );
}
