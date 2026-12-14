"use client";
import { startTransition, useActionState } from "react";
import { CONTACT_PREFS, DEVICE_TYPES, SERVICE_TYPES, STATUSES, STATUS_LABEL } from "@/lib/site";
import { createBookingAction } from "../../../actions";

const field = { display: "grid", gap: 4, fontSize: 13, fontWeight: 500 } as const;
const full = { width: "100%" } as const;

export function NewBookingForm({ staff }: { staff: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(createBookingAction, undefined);
  return (
    // Submitted via onSubmit (not the action prop) so React doesn't clear the form when validation fails.
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="adm-grid2"
    >
      <div className="adm-stack">
        <div className="adm-card">
          <h2>Customer</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <label style={field}>Name *<input name="name" required autoFocus style={full} /></label>
            <div className="adm-row">
              <label style={field}>Phone *<input name="phone" type="tel" required style={full} /></label>
              <label style={field}>Email (optional)<input name="email" type="email" style={full} placeholder="for confirmation & tracking" /></label>
            </div>
            <div className="adm-row">
              <label style={field}>Booked via
                <select name="source" defaultValue="walk_in" style={full}>
                  <option value="walk_in">Walk-in</option>
                  <option value="phone">Phone call</option>
                  <option value="other">Other</option>
                </select>
              </label>
              <label style={field}>Contact preference
                <select name="contactPref" defaultValue="Phone call" style={full}>
                  {CONTACT_PREFS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
            </div>
          </div>
        </div>
        <div className="adm-card">
          <h2>Device &amp; repair</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <div className="adm-row">
              <label style={field}>Device type *
                <select name="deviceType" required defaultValue="" style={full}>
                  <option value="" disabled>Select…</option>
                  {DEVICE_TYPES.map((d) => <option key={d}>{d}</option>)}
                </select>
              </label>
              <label style={field}>Brand &amp; model *<input name="brandModel" required placeholder="e.g. Samsung S22" style={full} /></label>
            </div>
            <label style={field}>Service *
              <select name="serviceType" required defaultValue="" style={full}>
                <option value="" disabled>Select…</option>
                {SERVICE_TYPES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label style={field}>Issue *<textarea name="issue" required placeholder="What's wrong, passcode notes, accessories left with the device…" /></label>
          </div>
        </div>
      </div>

      <div className="adm-stack">
        <div className="adm-card">
          <h2>Job details</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <label style={field}>Status
              <select name="status" defaultValue="confirmed" style={full}>
                {STATUSES.filter((s) => s !== "cancelled").map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
              </select>
            </label>
            <div className="adm-row">
              <label style={field}>Quoted price (£)<input name="quotedPrice" inputMode="decimal" placeholder="e.g. 79.99" style={full} /></label>
              <label style={field}>Technician
                <select name="assignedTo" defaultValue="" style={full}>
                  <option value="">Unassigned</option>
                  {staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </label>
            </div>
            <label style={field}>Drop-off / appointment (UK time)<input name="preferredAt" type="datetime-local" style={full} /></label>
            <label className="adm-check"><input type="checkbox" name="notify" defaultChecked /> Email the customer a confirmation with their reference (if an email is given)</label>
            <button className="adm-btn" type="submit" disabled={pending} style={{ justifySelf: "start" }}>{pending ? "Saving…" : "Create booking"}</button>
            {state?.error && <p className="adm-msg err" role="alert">{state.error}</p>}
          </div>
        </div>
      </div>
    </form>
  );
}
