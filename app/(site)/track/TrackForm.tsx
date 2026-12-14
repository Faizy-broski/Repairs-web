"use client";
import { useActionState } from "react";
import { STATUSES, SITE } from "@/lib/site";
import { trackAction } from "./actions";

const FLOW = STATUSES.filter((s) => s !== "cancelled");

export function TrackForm({ initialRef }: { initialRef: string }) {
  const [res, action, pending] = useActionState(trackAction, undefined);
  const found = res && "reference" in res ? res : null;
  const step = found ? FLOW.indexOf(found.status as (typeof FLOW)[number]) : -1;
  return (
    <>
      <form className="form trk-form" action={action}>
        <div className="fr">
          <input name="reference" placeholder={`Booking reference (${SITE.refPrefix}-XXXXXX)`} defaultValue={initialRef} required aria-label="Booking reference" style={{ textTransform: "uppercase" }} />
          <input name="email" type="email" placeholder="Email used to book" required aria-label="Email" />
        </div>
        <button className="send" type="submit" disabled={pending}>{pending ? "Checking…" : "Track Repair"}</button>
        {res && "error" in res && <p className="fmsg" role="alert">{res.error}</p>}
      </form>
      {found && (
        <div className="trk-card" role="status">
          <div className="trk-top">
            <div><small>Booking</small><b>{found.reference}</b></div>
            <span className={`trk-badge ${found.status}`}>{found.label}</span>
          </div>
          <p className="trk-msg">{found.message}</p>
          {found.status !== "cancelled" && (
            <ol className="trk-steps">
              {FLOW.map((s, i) => <li key={s} className={i <= step ? "on" : ""}><i />{s.replace("_", " ")}</li>)}
            </ol>
          )}
          <dl className="trk-kv">
            <dt>Device</dt><dd>{found.device}</dd>
            <dt>Service</dt><dd>{found.service}</dd>
            <dt>Booked</dt><dd>{found.bookedAt}</dd>
            {found.quotedPrice && (<><dt>Quote</dt><dd>£{found.quotedPrice}</dd></>)}
          </dl>
          {found.history.length > 0 && (
            <ul className="trk-hist">{found.history.map((h, i) => <li key={i}>{h.message}<small>{h.at}</small></li>)}</ul>
          )}
        </div>
      )}
    </>
  );
}
