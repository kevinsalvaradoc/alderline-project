import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Script from "next/script"
import Image from "next/image"
import NextTopLoader from "nextjs-toploader"

import "./globals.css"
import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"
import { MobileCtaBar } from "@/components/site/mobile-cta-bar"
import { EstimatorDialog } from "@/components/site/estimator"
import { AttributionCapture } from "@/components/site/attribution"
import { ThemeProvider } from "@/components/theme-provider"
import { MotionRoot } from "@/components/motion/motion-root"
import { JsonLd } from "@/components/site/json-ld"
import { businessSchema } from "@/lib/schema"
import logoReverse from "@/public/brand/alderline-logo-reverse.png"
import { site } from "@/lib/content/site"
import { isIndexable } from "@/lib/seo"

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Variable.woff2",
      weight: "300 900",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
})

const gambetta = localFont({
  src: [
    {
      path: "./fonts/Gambetta-Variable.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-gambetta",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
})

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

const DIRECTION_CONTRACT = `<!--
THESIS: A premium architectural exterior company, not a contractor template. Night-lit homes, serif display and the logo's own blues carry quality; every page still makes the next step obvious.
OWN-WORLD: Cool white grounds (#f4f6f9) alternating with deep navy night bands (#08132a) from the logo; logo blue (#0b57d0 actions, #2880f8 accents, #6fb1ff on navy) is the only color. Gambetta serif display, Satoshi body, tracked uppercase eyebrows, 2px radii, hairline rules.
STORY: The visitor sees craftsmanship first, understands the four services and the Alderline Standard, sees how a project runs, and requests an estimate or calls.
FIRST VIEWPORT: Short first-visit curtain with the logo, lifting onto a full-bleed dusk photograph of a lit home under a navy scrim; left-aligned eyebrow, two-line serif H1 building word by word, one-line promise, blue Request an Estimate and a hairline secondary; trust bar on the bottom edge.
FORM: Client-supplied mock (Oct 2026) for layout and mood; palette held to the logo colors until the client asks otherwise.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`

const gaId = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-US" className={`${satoshi.variable} ${gambetta.variable}`} suppressHydrationWarning>
      <head>
        {/* Arms scroll reveals only when JS runs; disarms if the motion runtime never starts */}
        <Script id="motion-ready" strategy="beforeInteractive">
          {`(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion-ready");setTimeout(function(){if(!window.__alderlineMotion)d.classList.remove("motion-ready")},6000);try{if(!sessionStorage.getItem("alderline:intro")){sessionStorage.setItem("alderline:intro","1");d.classList.add("intro-on");setTimeout(function(){d.classList.remove("intro-on")},2600)}}catch(e){}})();`}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col pb-[calc(68px+env(safe-area-inset-bottom))] lg:pb-0">
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        <a
          href="#main"
          className="sr-only z-[60] rounded-xs bg-ink px-4 py-3 text-sm font-medium text-ground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {/* First-visit intro curtain; shown only when the inline script arms it */}
        <div aria-hidden className="intro">
          <div className="intro-mark w-[min(260px,56vw)]">
            <Image
              src={logoReverse}
              alt=""
              sizes="260px"
              loading="eager"
              className="h-auto w-full"
            />
          </div>
          <span className="intro-bar" />
        </div>
        <NextTopLoader
          color="var(--brand)"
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
          {site.features.instantEstimator ? <EstimatorDialog /> : null}
          <AttributionCapture />
          <MotionRoot />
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
