"use client";
import { useActionState, useState } from "react";
import { STATUSES, STATUS_LABEL, SITE } from "@/lib/site";
import { trackAction } from "./actions";

const FLOW = STATUSES.filter((s) => s !== "cancelled");

const Check = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
);

export function TrackForm({ initialRef }: { initialRef: string }) {
  const [res, action, pending] = useActionState(trackAction, undefined);
  // Controlled so React 19 doesn't clear the fields after each lookup.
  const [ref, setRef] = useState(initialRef);
  const [email, setEmail] = useState("");
  const found = res && "reference" in res ? res : null;
  const step = found ? FLOW.indexOf(found.status as (typeof FLOW)[number]) : -1;

  return (
    <>
      <form className="trk-panel" action={action}>
        <div className="trk-fields">
          <label className="trk-field">
            <span>Booking reference</span>
            <input name="reference" placeholder={`${SITE.refPrefix}-XXXXXX`} value={ref} onChange={(e) => setRef(e.target.value)} required autoComplete="off" spellCheck={false} className="trk-ref-in" />
          </label>
          <label className="trk-field">
            <span>Email address</span>
            <input name="email" type="email" placeholder="The email you booked with" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
        </div>
        <button className="trk-submit" type="submit" disabled={pending}>
          {pending ? (
            <><i className="trk-spin" aria-hidden="true" />Checking…</>
          ) : (
            <><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>Track repair</>
          )}
        </button>
        <p className="trk-hint">Your reference is in the confirmation email we sent when you booked.</p>
        {res && "error" in res && (
          <p className="trk-err" role="alert">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 8v5M12 16h.01" /></svg>
            {res.error}
          </p>
        )}
      </form>

      {found && (
        <section className="trk-result" role="status" aria-label="Repair status">
          <div className="trk-r-head">
            <div>
              <small>Booking reference</small>
              <b>{found.reference}</b>
            </div>
            <span className={`trk-badge s-${found.status}`}>{found.label}</span>
          </div>

          <p className="trk-msg">{found.message}</p>

          {found.status !== "cancelled" && (
            <ol className="trk-steps" style={{ "--p": Math.max(step, 0) / (FLOW.length - 1) } as React.CSSProperties}>
              {FLOW.map((s, i) => (
                <li key={s} className={i < step ? "done" : i === step ? "now" : ""} aria-current={i === step ? "step" : undefined}>
                  <i>{i < step ? <Check /> : i + 1}</i>
                  <span>{STATUS_LABEL[s]}</span>
                </li>
              ))}
            </ol>
          )}

          <dl className="trk-kv">
            <div><dt>Device</dt><dd>{found.device}</dd></div>
            <div><dt>Service</dt><dd>{found.service}</dd></div>
            <div><dt>Booked</dt><dd>{found.bookedAt}</dd></div>
            {found.quotedPrice && <div><dt>Quote</dt><dd>£{found.quotedPrice}</dd></div>}
          </dl>

          {found.history.length > 0 && (
            <div className="trk-hist">
              <h3>History</h3>
              <ul>
                {[...found.history].reverse().map((h, i) => (
                  <li key={i}><p>{h.message}</p><small>{h.at}</small></li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </>
  );
}
