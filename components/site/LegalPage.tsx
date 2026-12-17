import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

/** Shared shell for the Privacy Policy and Terms pages (same top bar and hero as /track). */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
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
          <span className="trk-eyebrow">{SITE.name}</span>
          <h1>{title}</h1>
          <p>Last updated {updated}</p>
        </div>
      </section>
      <div className="wrap trk-main">
        <article className="legal">
          {children}
          <h2>Contact us</h2>
          <p>
            {SITE.name}, {SITE.address}<br />
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
            Phone: <a href={SITE.phoneHref}>{SITE.phone}</a>
            {SITE.mobile && <> or <a href={SITE.mobileHref}>{SITE.mobile}</a></>}
          </p>
          <p className="legal-x">
            <Link href="/privacy">Privacy Policy</Link> · <Link href="/terms">Terms of Service</Link>
          </p>
        </article>
      </div>
    </main>
  );
}
