import type { Metadata } from "next";
import { DM_Sans, Raleway } from "next/font/google";
import GoogleAnalytics from "@/app/components/analytics/GoogleAnalytics";
import AnalyticsPageTracker from "@/app/components/analytics/AnalyticsPageTracker";
import AutoLinkTracking from "@/app/components/analytics/AutoLinkTracking";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-raleway",
  display: "swap",
});

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.vptools.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "VP Tools — Precision in Every Cut",
    template: "%s | VP Tools",
  },
  description:
    "VP Tools manufactures solid-carbide and indexable cutting tools and offers tool reconditioning from Kolhapur, India.",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
  openGraph: {
    title: "VP Tools — Precision in Every Cut",
    description:
      "VP Tools manufactures solid-carbide and indexable cutting tools and offers tool reconditioning from Kolhapur, India.",
    url: BASE_URL,
    siteName: "VP Tools",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/vp-tools-og.png",
        width: 1200,
        height: 630,
        alt: "VP Tools — Precision in Every Cut",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VP Tools — Precision in Every Cut",
    description:
      "VP Tools manufactures solid-carbide and indexable cutting tools and offers tool reconditioning from Kolhapur, India.",
    images: ["/vp-tools-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${raleway.variable}`}>
      <body>
        <GoogleAnalytics />
        <AnalyticsPageTracker />
        <AutoLinkTracking />
        {children}
      </body>
    </html>
  );
}
