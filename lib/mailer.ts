import "server-only";
import { render } from "@react-email/render";
import nodemailer, { type Transporter } from "nodemailer";
import type { ReactElement } from "react";
import { BRAND } from "./brands";
import { logoAttachment } from "./email-assets";

let transporter: Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT || 587);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export const MAIL_FROM = () => process.env.MAIL_FROM || `${BRAND.name} <${BRAND.email}>`;
export const SHOP_EMAIL = () => process.env.SHOP_NOTIFY_EMAIL || BRAND.notifyEmail;

export async function sendMail(opts: { to: string; subject: string; react: ReactElement; replyTo?: string }) {
  const t = getTransporter();
  if (!t) {
    console.warn(`[mailer] SMTP not configured; skipped "${opts.subject}" to ${opts.to}`);
    return { ok: false as const, skipped: true };
  }
  const html = await render(opts.react);
  const text = await render(opts.react, { plainText: true });
  await t.sendMail({
    from: MAIL_FROM(),
    to: opts.to,
    replyTo: opts.replyTo || SHOP_EMAIL(),
    subject: opts.subject,
    html,
    text,
    attachments: logoAttachment(),
  });
  return { ok: true as const };
}
