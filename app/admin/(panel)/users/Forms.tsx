"use client";
import { useActionState, useEffect, useState } from "react";
import { createUserAction, resetPasswordAction } from "../../actions";
import { PasswordInput } from "../../PasswordInput";

const EMPTY = { name: "", email: "", password: "", role: "staff" };

export function NewUserForm() {
  const [state, action, pending] = useActionState(createUserAction, undefined);
  // Controlled fields: React 19 resets forms after an action, which would wipe the inputs on an error.
  const [v, setV] = useState(EMPTY);
  useEffect(() => { if (state?.ok) setV(EMPTY); }, [state]);
  const bind = (k: keyof typeof EMPTY) => ({ name: k, value: v[k], onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });
  return (
    <form action={action} style={{ display: "grid", gap: 10 }}>
      <input {...bind("name")} placeholder="Full name" required />
      <input {...bind("email")} type="email" placeholder="Email" required />
      <PasswordInput {...bind("password")} placeholder="Temporary password (10+ chars)" minLength={10} required autoComplete="new-password" />
      <select {...bind("role")}><option value="staff">Staff</option><option value="admin">Admin</option></select>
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
      <PasswordInput name="password" placeholder="New password (10+ chars)" minLength={10} required autoComplete="new-password" />
      <button className="adm-btn ghost" type="submit" disabled={pending} style={{ justifySelf: "start" }}>Update password</button>
      {state?.ok && <p className="adm-msg">{state.ok}</p>}
      {state?.error && <p className="adm-msg err">{state.error}</p>}
    </form>
  );
}
