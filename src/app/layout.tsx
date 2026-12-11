import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/outfit";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/content/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bates — Buy and sell gift cards. Trade USDT.",
    template: "%s · Bates",
  },
  description: site.description,
  applicationName: "Bates",
  keywords: [
    "gift cards Nigeria",
    "sell gift cards for naira",
    "buy gift cards",
    "USDT to naira",
    "Bates",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Bates",
    title: "Bates — Buy and sell gift cards. Trade USDT.",
    description: site.description,
    locale: "en_NG",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Bates" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#033823",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
