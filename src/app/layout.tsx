import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import { StickyProposalCTA } from "@/components/ui/StickyProposalCTA";
import { GoogleAnalytics } from "@next/third-parties/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kreative Dream Productions — Corporate Event Marketing",
    template: "%s | Kreative Dream Productions",
  },
  description:
    "Full-service corporate event marketing company operating across India, UAE, Thailand & Canada. On-site, virtual, and hybrid events with measurable ROI.",
  keywords: [
    "corporate event company India",
    "event marketing agency UAE",
    "hybrid event production",
    "virtual event management company",
    "tradeshow marketing agency",
    "B2B event agency",
    "demand generation events",
    "Cvent event management",
    "corporate roadshow planning Canada",
  ],
  openGraph: {
    type: "website",
    siteName: "Kreative Dream Productions LLP",
    title: "Kreative Dream Productions — Corporate Event Marketing",
    description:
      "Full-service corporate event marketing across India, UAE, Thailand & Canada.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="font-body bg-bg text-primary antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
        <StickyProposalCTA />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
