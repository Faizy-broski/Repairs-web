"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SITE } from "@/lib/site";

type Props = { reference: string; name: string; email: string; emailed: boolean; onClose: () => void };

/** Confirmation popup shown after a booking succeeds, with a one-click copyable reference. */
export function BookingSuccess({ reference, name, email, emailed, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const first = name.trim().split(/\s+/)[0] || "there";

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [onClose]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(reference);
    } catch {
      // Fallback for browsers/contexts without the async clipboard API (e.g. plain http on a LAN IP).
      const t = document.createElement("textarea");
      t.value = reference;
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return createPortal(
    <div className="bk-ov" onMouseDown={(e) => e.target === e.currentTarget && onClose()} data-lenis-prevent>
      <div className="bk-card" role="dialog" aria-modal="true" aria-labelledby="bk-title" aria-describedby="bk-desc">
        <button ref={closeRef} type="button" className="bk-x" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="bk-badge" aria-hidden="true">
          <svg viewBox="0 0 52 52"><circle className="bk-ring" cx="26" cy="26" r="23" /><path className="bk-tick" d="M15 27l7 7 15-15" /></svg>
        </div>

        <h3 id="bk-title">Booking confirmed!</h3>
        <p id="bk-desc" className="bk-sub">Thanks, {first}. Your repair is booked with {SITE.short}.</p>

        <div className="bk-ref">
          <small>Your booking reference</small>
          <div className="bk-ref-row">
            <code aria-label={`Reference ${reference.split("").join(" ")}`}>{reference}</code>
            <button type="button" className={`bk-copy${copied ? " on" : ""}`} onClick={copy} aria-live="polite">
              {copied ? (
                <><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>Copied</>
              ) : (
                <><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>Copy</>
              )}
            </button>
          </div>
        </div>

        <p className="bk-note">
          {emailed
            ? <>We&apos;ve emailed a confirmation to <b>{email}</b>. Keep this reference to track your repair.</>
            : <>Please save this reference — you&apos;ll need it to track your repair. We&apos;ll contact you shortly.</>}
        </p>

        <div className="bk-actions">
          <a className="bk-btn bk-primary" href={`/track?ref=${encodeURIComponent(reference)}`}>Track your repair</a>
          <button type="button" className="bk-btn bk-ghost" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
