import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { en } from "@/content/en";
import { siteUrl } from "@/lib/site-url";
import { site } from "@/config/site";
import { anchors } from "@/lib/sections";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

/** SEO metadata. The OG image comes from app/opengraph-image.tsx, JSON-LD from app/page.tsx. */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: en.meta.title,
  description: en.meta.description,
  keywords: en.meta.keywords,
  applicationName: site.brandName,
  category: "food",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    url: "/",
    title: en.meta.ogTitle,
    description: en.meta.ogDescription,
    siteName: site.brandName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.ogTitle,
    description: en.meta.ogDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#F4EBDD",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <a
          href={`#${anchors.main}`}
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-80 focus:inline-flex focus:h-11 focus:items-center focus:rounded-full focus:bg-charcoal focus:px-5 focus:text-small focus:text-cream"
        >
          {en.nav.a11y.skipToContent}
        </a>
        <SmoothScroll>
          <Navbar />
          <main id={anchors.main} tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
