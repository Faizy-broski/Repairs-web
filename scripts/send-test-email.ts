// Sends a sample booking confirmation through a shop's real SMTP settings.
// Usage: npm run test:email -- <env-file> <to-address>
//   e.g. npm run test:email -- .env.fcl.local you@gmail.com
import { config } from "dotenv";
const [envFile = ".env.local", to] = process.argv.slice(2);
config({ path: envFile, quiet: true });

async function main() {
  if (!to) throw new Error("Usage: npm run test:email -- <env-file> <to-address>");
  // Imported after the env file is loaded so the brand (NEXT_PUBLIC_BRAND) is picked up.
  const { createElement } = await import("react");
  const { render } = await import("@react-email/render");
  const nodemailer = (await import("nodemailer")).default;
  const { BRAND } = await import("../lib/brands");
  const { default: BookingReceived } = await import("../emails/BookingReceived");
  const { logoAttachment } = await import("../lib/email-assets");

  const e = process.env;
  const port = Number(e.SMTP_PORT || 587);
  const t = nodemailer.createTransport({ host: e.SMTP_HOST, port, secure: port === 465, auth: { user: e.SMTP_USER, pass: e.SMTP_PASS } });
  const sample = createElement(BookingReceived, {
    b: {
      reference: `${BRAND.refPrefix}-TEST01`, customerName: "Test Customer", email: to, phone: "07000 000000",
      deviceType: "Phone", brandModel: "iPhone 13", serviceType: BRAND.services[0], issue: "This is a test email from the booking system.",
      preferredAt: null, contactPref: "Email",
    },
  });
  const info = await t.sendMail({
    from: e.MAIL_FROM || `${BRAND.name} <${BRAND.email}>`,
    to,
    subject: `Test: booking confirmation — ${BRAND.name}`,
    html: await render(sample),
    text: await render(sample, { plainText: true }),
    attachments: logoAttachment(),
  });
  console.log(`Sent via ${e.SMTP_HOST} as ${e.SMTP_USER}`);
  console.log(`  accepted: ${info.accepted.join(", ") || "-"}  rejected: ${info.rejected.join(", ") || "-"}`);
  console.log(`  server response: ${info.response}`);
}
main().catch((err) => { console.error("Send failed:", err.message); process.exit(1); });
