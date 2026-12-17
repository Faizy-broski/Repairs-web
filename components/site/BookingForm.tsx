"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT_PREFS, DEVICE_TYPES, SERVICE_TYPES, SITE } from "@/lib/site";
import { BookingSuccess } from "./BookingSuccess";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "ok"; reference: string; name: string; email: string; emailed: boolean }
  | { kind: "error"; message: string; fields?: Record<string, string[]> };

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [service, setService] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const closePopup = useCallback(() => setShowPopup(false), []);
  const formRef = useRef<HTMLFormElement>(null);

  // "Learn More" on a service card preselects that service here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-service]");
      if (a?.dataset.service && (SERVICE_TYPES as readonly string[]).includes(a.dataset.service)) setService(a.dataset.service);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    // preferredAt is sent as the raw wall-clock time; the server reads it as UK time whatever the visitor's computer is set to.
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState({ kind: "error", message: json.error || `Something went wrong. Please call us on ${SITE.phone}.`, fields: json.fields });
        return;
      }
      setState({ kind: "ok", reference: json.reference, name: data.name, email: data.email, emailed: json.emailed === true });
      setShowPopup(true);
      formRef.current?.reset();
      setService("");
    } catch {
      setState({ kind: "error", message: `Network error. Please try again, or call us on ${SITE.phone}.` });
    }
  }

  const fieldErr = (k: string) => (state.kind === "error" ? state.fields?.[k]?.[0] : undefined);
  const today = new Date().toISOString().slice(0, 16);

  return (
    <form className={`form${compact ? " compact" : ""}`} id="form" ref={formRef} onSubmit={onSubmit} noValidate={false}>
      {compact ? (
        <div className="fhead">
          <h3>Get a Free Repair Quote</h3>
          <p>Tell us what&apos;s wrong and we&apos;ll get back to you quickly with a price.</p>
        </div>
      ) : (
        <h3>Book a Repair</h3>
      )}
      <div className="fr">
        <input name="name" placeholder="Your Name" required aria-label="Your name" autoComplete="name" />
        <input name="email" type="email" placeholder="Email Address" required aria-label="Email address" autoComplete="email" />
      </div>
      <div className="fr">
        <input name="phone" type="tel" placeholder="Phone Number" required aria-label="Phone number" autoComplete="tel" />
        <select name="contactPref" aria-label="Preferred contact method" defaultValue="Phone call">
          {CONTACT_PREFS.map((c) => <option key={c} value={c}>Contact me by {c.toLowerCase()}</option>)}
        </select>
      </div>
      <div className="fr">
        <select name="deviceType" required aria-label="Device type" defaultValue="">
          <option value="" disabled>Select Device Type</option>
          {DEVICE_TYPES.map((d) => <option key={d}>{d}</option>)}
        </select>
        <input name="brandModel" placeholder="Brand & Model (e.g. iPhone 13)" required aria-label="Brand and model" />
      </div>
      <div className="fr">
        <select name="serviceType" required aria-label="Service type" value={service} onChange={(e) => setService(e.target.value)}>
          <option value="" disabled>Select Service Type</option>
          {SERVICE_TYPES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input name="preferredAt" type="datetime-local" min={today} aria-label="Preferred drop-off date and time (optional)" title="Preferred drop-off (optional)" />
      </div>
      <textarea name="issue" placeholder="Tell us about your device issue..." required minLength={10} aria-label="Describe the issue" />
      {/* honeypot: hidden from people, filled by bots */}
      <div style={{ display: "none" }} aria-hidden="true">
        <input name="hp_x7" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <button className="send" type="submit" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending…" : "Book My Repair"}
      </button>
      {state.kind === "ok" && showPopup && (
        <BookingSuccess reference={state.reference} name={state.name} email={state.email} emailed={state.emailed} onClose={closePopup} />
      )}
      <p className="fmsg" role="status">
        {state.kind === "ok" && (
          <>
            Booking confirmed — reference <b>{state.reference}</b>.{" "}
            <a href={`/track?ref=${state.reference}`} style={{ textDecoration: "underline" }}>Track your repair</a>
          </>
        )}
        {state.kind === "error" && (
          <>
            {state.message}
            {state.fields && Object.entries(state.fields).map(([k]) => fieldErr(k) && <span key={k} style={{ display: "block" }}>• {fieldErr(k)}</span>)}
          </>
        )}
      </p>
    </form>
  );
}
