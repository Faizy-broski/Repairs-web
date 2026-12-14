"use client";
import { useActionState } from "react";
import { STATUSES, STATUS_LABEL, type BookingStatus } from "@/lib/site";
import { updateBookingAction } from "../../../actions";

export function UpdateForm(p: { id: string; status: BookingStatus; quotedPrice: string; assignedTo: string; staff: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(updateBookingAction, undefined);
  return (
    <form action={action} style={{ display: "grid", gap: 12 }}>
      <input type="hidden" name="id" value={p.id} />
      <label style={{ fontSize: 13, fontWeight: 500 }}>Status
        <select name="status" defaultValue={p.status} style={{ width: "100%", marginTop: 4 }}>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
      </label>
      <div className="adm-row">
        <label style={{ fontSize: 13, fontWeight: 500 }}>Quoted price (£)
          <input name="quotedPrice" inputMode="decimal" placeholder="e.g. 79.99" defaultValue={p.quotedPrice} style={{ width: "100%", marginTop: 4 }} />
        </label>
        <label style={{ fontSize: 13, fontWeight: 500 }}>Technician
          <select name="assignedTo" defaultValue={p.assignedTo} style={{ width: "100%", marginTop: 4 }}>
            <option value="">Unassigned</option>
            {p.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
      </div>
      <label style={{ fontSize: 13, fontWeight: 500 }}>Note
        <textarea name="note" placeholder="Internal note, or a message to the customer if you email them below" style={{ marginTop: 4 }} />
      </label>
      <label className="adm-check"><input type="checkbox" name="notify" /> Email the customer about this update (includes the note)</label>
      <button className="adm-btn" type="submit" disabled={pending} style={{ justifySelf: "start" }}>{pending ? "Saving…" : "Save changes"}</button>
      {state?.ok && <p className="adm-msg">{state.ok}</p>}
      {state?.error && <p className="adm-msg err">{state.error}</p>}
    </form>
  );
}
