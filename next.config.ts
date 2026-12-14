import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NEXT_DIST_DIR lets a test build run without touching the dev server's .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  serverExternalPackages: ["nodemailer"],
  // Email logos are read from disk and embedded in emails, so ship them with the server functions on Vercel.
  outputFileTracingIncludes: { "/**/*": ["./public/brands/**/*"] },
};

export default nextConfig;
