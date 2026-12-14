// Switch which shop runs locally: copies .env.<brand>.local to .env.local
// Usage: npm run use:fcl  |  npm run use:infinity
import fs from "node:fs";

const brand = process.argv[2];
const src = `.env.${brand}.local`;
if (!brand || !fs.existsSync(src)) {
  console.error(`Missing ${src}. Available: ${fs.readdirSync(".").filter((f) => /^\.env\.[a-z]+\.local$/.test(f)).join(", ") || "none"}`);
  process.exit(1);
}
const empty = fs.readFileSync(src, "utf8").split(/\r?\n/).filter((l) => /^(DATABASE_URL|AUTH_SECRET|SMTP_USER|SMTP_PASS)=\s*$/.test(l)).map((l) => l.split("=")[0]);
fs.copyFileSync(src, ".env.local");
fs.rmSync(".next/cache/fetch-cache", { recursive: true, force: true });
console.log(`Active brand: ${brand}  (.env.local ← ${src})`);
if (empty.length) console.log(`Still empty: ${empty.join(", ")}`);
console.log("Restart `npm run dev` if it is running.");
