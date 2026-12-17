import Link from "next/link";
import { SITE } from "@/lib/site";
import { TrackForm } from "./TrackForm";

export const metadata = { title: "Track your repair" };

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  return (
    <main className="trk">
      <header className="trk-bar">
        <div className="wrap trk-bar-in">
          <Link href="/" className="trk-logo" aria-label={`${SITE.short} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.logo} alt={SITE.short} />
          </Link>
          <Link href="/" className="trk-back">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
            Back to website
          </Link>
        </div>
      </header>

      <section className="trk-hero">
        <div className="wrap">
          <span className="trk-eyebrow">Repair tracking</span>
          <h1>Track your repair</h1>
          <p>Enter your booking reference and the email you booked with to see the latest status of your device.</p>
        </div>
      </section>

      <div className="wrap trk-main">
        <TrackForm initialRef={(ref || "").toUpperCase().slice(0, 10)} />

        <div className="trk-help">
          <a href={SITE.phoneHref} className="trk-help-i">
            <span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg></span>
            <div><small>Call us</small><b>{SITE.phone}</b>{SITE.mobile && <small>or {SITE.mobile}</small>}</div>
          </a>
          <a href={`mailto:${SITE.email}`} className="trk-help-i">
            <span aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg></span>
            <div><small>Email us</small><b>{SITE.email}</b></div>
          </a>
        </div>
      </div>
    </main>
  );
}
