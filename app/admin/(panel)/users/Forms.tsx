"use client";
import { useActionState } from "react";
import { createUserAction, resetPasswordAction } from "../../actions";

export function NewUserForm() {
  const [state, action, pending] = useActionState(createUserAction, undefined);
  return (
    <form action={action} style={{ display: "grid", gap: 10 }}>
      <input name="name" placeholder="Full name" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Temporary password (10+ chars)" minLength={10} required autoComplete="new-password" />
      <select name="role" defaultValue="staff"><option value="staff">Staff</option><option value="admin">Admin</option></select>
      <button className="adm-btn" type="submit" disabled={pending} style={{ justifySelf: "start" }}>{pending ? "Adding…" : "Add user"}</button>
      {state?.ok && <p className="adm-msg">{state.ok}</p>}
      {state?.error && <p className="adm-msg err">{state.error}</p>}
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(resetPasswordAction, undefined);
  return (
    <form action={action} style={{ display: "grid", gap: 10 }}>
      <input name="password" type="password" placeholder="New password (10+ chars)" minLength={10} required autoComplete="new-password" />
      <button className="adm-btn ghost" type="submit" disabled={pending} style={{ justifySelf: "start" }}>Update password</button>
      {state?.ok && <p className="adm-msg">{state.ok}</p>}
      {state?.error && <p className="adm-msg err">{state.error}</p>}
    </form>
  );
}
