import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Allura } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { StickyWhatsApp } from "@/components/layout/StickyWhatsApp";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { SALON } from "@/lib/salon";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const SITE_URL = "https://salonistudiosaket.com";

export const viewport: Viewport = {
  themeColor: "#5b1a2e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SALON.name} — Best Unisex Salon in Saket | 4.9★ on Google`,
    template: `%s · ${SALON.name}`,
  },
  description: `${SALON.tagline}. ${SALON.rating}★ from ${SALON.reviewCount.toLocaleString("en-IN")} Google reviews. Hair, colour, bridal makeup, facials & more. ${SALON.address.line1}, ${SALON.address.line2}. Book on WhatsApp.`,
  keywords: [
    "best unisex salon saket",
    "salon near me saket",
    "haircut saket",
    "bridal makeup saket",
    "hair colour delhi",
    "keratin saket",
    "salon dda market saket",
    "L'Oréal salon saket",
  ],
  openGraph: {
    type: "website",
    title: `${SALON.name} — Saket's most loved unisex salon`,
    description: `${SALON.rating}★ from ${SALON.reviewCount.toLocaleString("en-IN")} reviews. Hair, colour, bridal & more.`,
    url: SITE_URL,
    siteName: SALON.name,
    locale: "en_IN",
    images: ["/media/storefront/storefront_main.jpg"],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${allura.variable}`}
    >
      <body
        className="min-h-screen bg-cream text-ink antialiased"
        suppressHydrationWarning
      >
        <OrganizationJsonLd />
        <SmoothScroll>
          <Nav />
          <main className="pt-20">{children}</main>
          <Footer />
          <StickyWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
