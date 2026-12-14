import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fcltechrepair.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FCL Mobile and Laptop Repairs | Phone Shop Worthing",
    template: "%s | FCL Tech Repair",
  },
  description:
    "Fast, reliable mobile phone and laptop repairs in Worthing. Screen repair, battery replacement, water damage, unlocking, buy & sell. Book online.",
  icons: { icon: "/img/logo.png" },
  openGraph: {
    title: "FCL Mobile and Laptop Repairs",
    description: "Expert phone, tablet and laptop repairs at 60 Goring Rd, Worthing.",
    images: ["/img/hero-bg.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
