import fs from "node:fs";
import path from "node:path";
import { BRAND } from "./brands";

export const LOGO_CID = "brand-logo";

/** Which logo the email header uses: the white version on the coloured band if the brand has one. */
export const emailLogoPath = () => BRAND.logoWhite ?? BRAND.logo;

/**
 * The brand logo as an inline (CID) attachment, so it shows in Gmail/Outlook without the email
 * having to fetch it from the website (localhost in dev, or a domain not yet pointed at Vercel).
 */
export function logoAttachment() {
  const file = path.join(process.cwd(), "public", emailLogoPath());
  if (!fs.existsSync(file)) return [];
  return [{ filename: path.basename(file), path: file, cid: LOGO_CID, contentDisposition: "inline" as const }];
}
