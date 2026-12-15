"use client";
import { useActionState, useEffect, useState } from "react";
import { STATUSES, STATUS_LABEL, type BookingStatus } from "@/lib/site";
import { updateBookingAction } from "../../../actions";
import { toast } from "../../../ui/toast";

export function UpdateForm(p: { id: string; status: BookingStatus; quotedPrice: string; assignedTo: string; staff: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(updateBookingAction, undefined);
  // Controlled fields so React 19's post-action form reset can't wipe a typed note when validation fails.
  const [status, setStatus] = useState<string>(p.status);
  const [price, setPrice] = useState(p.quotedPrice);
  const [assignee, setAssignee] = useState(p.assignedTo);
  const [note, setNote] = useState("");
  const [notify, setNotify] = useState(false);
  useEffect(() => {
    if (state?.ok) {
      setNote(""); setNotify(false);
      toast(state.ok, /failed|skipped|wasn.t/i.test(state.ok) ? "info" : "success", 4500);
    }
  }, [state]);

  const label = { fontSize: 13, fontWeight: 500 } as const;
  return (
    <form action={action} style={{ display: "grid", gap: 12 }}>
      <input type="hidden" name="id" value={p.id} />
      <label style={label}>Status
        <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: "100%", marginTop: 4 }}>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
      </label>
      <div className="adm-row">
        <label style={label}>Quoted price (£)
          <input name="quotedPrice" inputMode="decimal" placeholder="e.g. 79.99" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", marginTop: 4 }} />
        </label>
        <label style={label}>Technician
          <select name="assignedTo" value={assignee} onChange={(e) => setAssignee(e.target.value)} style={{ width: "100%", marginTop: 4 }}>
            <option value="">Unassigned</option>
            {p.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
      </div>
      <label style={label}>Note
        <textarea name="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Internal note, or a message to the customer if you email them below" style={{ marginTop: 4 }} />
      </label>
      <label className="adm-check">
        <input type="checkbox" name="notify" checked={notify} onChange={(e) => setNotify(e.target.checked)} /> Email the customer about this update (includes the note)
      </label>
      <button className="adm-btn" type="submit" disabled={pending} style={{ justifySelf: "start" }}>{pending ? "Saving…" : "Save changes"}</button>
      {state?.error && <p className="adm-msg err">{state.error}</p>}
    </form>
  );
}
