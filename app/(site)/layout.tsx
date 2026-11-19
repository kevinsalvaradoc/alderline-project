import type { Metadata, Viewport } from "next"

import "../globals.css"
import { SiteDocument } from "@/components/site/site-document"
import { site } from "@/lib/content/site"
import { isIndexable } from "@/lib/seo"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    template: "%s",
  },
  description:
    "Roofing, siding, gutters and storm damage restoration on Chicago's northwest side. Written estimates, clean job sites, one team for the whole exterior.",
  applicationName: site.name,
  robots: isIndexable ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Google Search Console HTML-tag verification (set in Vercel)
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#08132a" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <SiteDocument>{children}</SiteDocument>
}
