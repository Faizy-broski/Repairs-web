"use client";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { toast } from "./toast";

type Confirm = { title: string; message: React.ReactNode; confirmLabel?: string; busyLabel?: string };

type Props = {
  /** A server action taking FormData. */
  action: (fd: FormData) => Promise<void>;
  /** Hidden values sent to the action. */
  fields: Record<string, string>;
  className?: string;
  title?: string;
  "aria-label"?: string;
  /** Toast shown once the action finishes. */
  done?: string;
  /** If set, a styled confirmation dialog is shown first. */
  confirm?: Confirm;
  children: React.ReactNode;
};

/** Runs a server action from a button, with an optional in-app confirmation dialog and a toast when done. */
export function ActionButton({ action, fields, className, title, done, confirm, children, ...rest }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, start] = useTransition();

  function run() {
    const fd = new FormData();
    Object.entries(fields).forEach(([k, v]) => fd.append(k, v));
    start(async () => {
      await action(fd);
      if (done) toast(done);
      setOpen(false);
    });
  }

  return (
    <>
      <button type="button" className={className} title={title} aria-label={rest["aria-label"]} disabled={busy} onClick={() => (confirm ? setOpen(true) : run())}>
        {children}
      </button>
      {open && confirm && <ConfirmDialog {...confirm} busy={busy} onCancel={() => !busy && setOpen(false)} onConfirm={run} />}
    </>
  );
}

function ConfirmDialog({ title, message, confirmLabel = "Delete", busyLabel = "Deleting…", busy, onCancel, onConfirm }: Confirm & { busy: boolean; onCancel: () => void; onConfirm: () => void }) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [onCancel]);

  return createPortal(
    <div className="adm-dlg-ov" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="adm-dlg" role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`}>
        <span className="adm-dlg-ic" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" /></svg>
        </span>
        <h3 id={`${id}-t`}>{title}</h3>
        <div id={`${id}-d`} className="adm-dlg-msg">{message}</div>
        <div className="adm-dlg-btns">
          <button ref={cancelRef} type="button" className="adm-btn ghost" onClick={onCancel} disabled={busy}>Cancel</button>
          <button type="button" className="adm-btn solid-danger" onClick={onConfirm} disabled={busy}>
            {busy && <i className="adm-spin" aria-hidden="true" />}{busy ? busyLabel : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
