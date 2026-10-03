import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Script from "next/script"
import NextTopLoader from "nextjs-toploader"

import "./globals.css"
import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"
import { MobileCtaBar } from "@/components/site/mobile-cta-bar"
import { EstimatorDialog } from "@/components/site/estimator"
import { AttributionCapture } from "@/components/site/attribution"
import { ThemeProvider } from "@/components/theme-provider"
import { RevealObserver } from "@/components/site/reveal"
import { JsonLd } from "@/components/site/json-ld"
import { businessSchema } from "@/lib/schema"
import { site } from "@/lib/content/site"
import { isIndexable } from "@/lib/seo"

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Variable.woff2",
      weight: "300 900",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-VariableItalic.woff2",
      weight: "300 900",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    template: "%s",
  },
  description:
    "Roofing, siding, gutters and storm damage restoration on Chicago's northwest side. Call, request an estimate, or see an instant roof estimate online.",
  applicationName: site.name,
  robots: isIndexable ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e12" },
  ],
  width: "device-width",
  initialScale: 1,
}

const DIRECTION_CONTRACT = `<!--
THESIS: One company for the whole exterior, explained calmly. A quiet, image-led site where every page makes the next step obvious. Refines the earlier transit-line world after client feedback (too heavy): the route survives only where order matters (process steps, service-area map).
OWN-WORLD: White and soft cool-gray grounds, near-black ink, one Alderline blue (#0B4DB8) for primary actions and small accents. Satoshi throughout, semibold headings with tight tracking, regular body. 12-20px radii on images and panels, 8px on controls, hairline dividers, no heavy rules, no mono labels.
STORY: The visitor sees one company covering the whole exterior, understands each step before it happens, and takes one of three actions: Call, Request an Estimate, Instant Roof Estimate.
FIRST VIEWPORT: Left: H1, one-line promise, Instant Roof Estimate (primary) and Request an Estimate, call link. Right: large rounded roofline photo with a small white service-area card.
FORM: Quieter refinement of seed b1b77d0c (transit wayfinding), per client feedback 3 Oct 2026.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`

const gaId = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-US" className={satoshi.variable} suppressHydrationWarning>
      <head>
        {/* Arms scroll reveals only when JS runs; disarms if the observer never starts */}
        <Script id="reveal-ready" strategy="beforeInteractive">
          {`(function(){var d=document.documentElement;if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("reveal-ready");setTimeout(function(){if(!window.__alderlineReveal)d.classList.remove("reveal-ready")},4000)})();`}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col pb-[calc(68px+env(safe-area-inset-bottom))] lg:pb-0">
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-ink px-4 py-3 text-sm font-medium text-ground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <NextTopLoader
          color="var(--link)"
          height={2}
          initialPosition={0.12}
          crawlSpeed={180}
          speed={320}
          easing="cubic-bezier(0.16, 1, 0.3, 1)"
          showSpinner={false}
          shadow={false}
          zIndex={60}
        />
        <ThemeProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileCtaBar />
          <EstimatorDialog />
          <AttributionCapture />
          <RevealObserver />
        </ThemeProvider>
        <JsonLd data={businessSchema()} />
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  )
}
