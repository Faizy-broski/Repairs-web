"use client";
import type { ButtonHTMLAttributes } from "react";

/** Submit button that asks for confirmation first; cancelling stops the form submit. */
export function ConfirmButton({ message, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { message: string }) {
  return <button type="submit" {...props} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }} />;
}
