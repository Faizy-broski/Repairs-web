"use client";
import { useEffect, useRef, useState } from "react";

export type ToastKind = "success" | "error" | "info";
type Item = { id: number; message: string; kind: ToastKind; ms: number };

// Module-level so toast() works from anywhere, even before <Toaster/> has mounted (queued until then).
let listener: ((t: Omit<Item, "id">) => void) | null = null;
const queue: Omit<Item, "id">[] = [];

export function toast(message: string, kind: ToastKind = "success", ms = 3800) {
  const t = { message, kind, ms };
  if (listener) listener(t);
  else queue.push(t);
}

const ICON: Record<ToastKind, React.ReactNode> = {
  success: <path d="M5 12l5 5 9-10" />,
  error: <><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
};

export function Toaster() {
  const [items, setItems] = useState<Item[]>([]);
  const seq = useRef(0);
  useEffect(() => {
    const dismissLater = (id: number, ms: number) => setTimeout(() => setItems((x) => x.map((i) => (i.id === id ? { ...i, ms: -1 } : i))), ms);
    listener = (t) => {
      const id = ++seq.current;
      setItems((x) => [...x.slice(-3), { ...t, id }]);
      dismissLater(id, t.ms);
    };
    queue.splice(0).forEach((t) => listener?.(t));
    return () => { listener = null; };
  }, []);
  const remove = (id: number) => setItems((x) => x.filter((i) => i.id !== id));
  return (
    <div className="adm-toasts" aria-live="polite" aria-atomic="false">
      {items.map((t) => (
        <div
          key={t.id}
          className={`adm-toast ${t.kind}${t.ms < 0 ? " out" : ""}`}
          role={t.kind === "error" ? "alert" : "status"}
          onAnimationEnd={(e) => e.animationName === "admToastOut" && remove(t.id)}
        >
          <span className="adm-toast-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{ICON[t.kind]}</svg>
          </span>
          <p>{t.message}</p>
          <button type="button" aria-label="Dismiss" onClick={() => remove(t.id)}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      ))}
    </div>
  );
}

/** Shows a toast once when a page loads with a one-off message (e.g. after a redirect), then strips the query params. */
export function FlashToast({ message, kind = "success", ms, clear }: { message: string; kind?: ToastKind; ms?: number; clear: string[] }) {
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return; // StrictMode runs effects twice in dev
    done.current = true;
    toast(message, kind, ms);
    const u = new URL(window.location.href);
    clear.forEach((k) => u.searchParams.delete(k));
    window.history.replaceState(window.history.state, "", u.pathname + (u.search || ""));
  }, [message, kind, ms, clear]);
  return null;
}
