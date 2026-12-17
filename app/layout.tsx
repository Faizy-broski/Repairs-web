import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import type { CSSProperties } from "react";
import { BRAND, brandCssVars } from "@/lib/brands";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || BRAND.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} | Phone & Laptop Repairs ${BRAND.town}`,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
  icons: { icon: BRAND.icon ?? BRAND.logo },
  openGraph: {
    title: BRAND.name,
    description: BRAND.description,
    images: ["/img/hero-bg.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} style={brandCssVars() as CSSProperties} data-brand={BRAND.id}>
      <body>{children}</body>
    </html>
  );
}
