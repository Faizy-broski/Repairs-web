import fs from "node:fs";
import path from "node:path";
import { processEnv } from "@next/env";

/**
 * Load an env file exactly the way Next.js does (including `$VAR` expansion and `\$` escapes),
 * so scripts and the app always see the same values. Existing process env vars win, as in Next.
 */
export function loadEnvFile(file: string) {
  const full = path.resolve(file);
  if (!fs.existsSync(full)) return;
  processEnv([{ path: full, contents: fs.readFileSync(full, "utf8"), env: {} }], process.cwd(), { info() {}, error: console.error }, true);
}
