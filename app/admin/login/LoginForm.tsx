"use client";
import { useActionState, useState } from "react";
import { loginAction } from "../actions";
import { PasswordInput } from "../PasswordInput";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(loginAction, undefined);
  // Controlled so React 19's automatic form reset after a failed attempt doesn't wipe the email.
  const [email, setEmail] = useState("");
  return (
    <form action={action}>
      {state?.error && <div className="login-err" role="alert">{state.error}</div>}
      <input type="hidden" name="next" value={next} />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="username" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="password">Password</label>
      <PasswordInput id="password" name="password" autoComplete="current-password" required />
      <button className="adm-btn" type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
