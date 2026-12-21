import Script from "next/script"
import Image from "next/image"
import NextTopLoader from "nextjs-toploader"

import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"
import { LandingFooter, LandingHeader } from "@/components/site/landing-chrome"
import { MobileCtaBar } from "@/components/site/mobile-cta-bar"
import { EstimatorDialog } from "@/components/site/estimator"
import { AttributionCapture } from "@/components/site/attribution"
import { MetaPixel } from "@/components/site/meta-pixel"
import { ThemeProvider } from "@/components/theme-provider"
import { MotionRoot } from "@/components/motion/motion-root"
import { JsonLd } from "@/components/site/json-ld"
import { businessSchema } from "@/lib/schema"
import { gambetta, satoshi } from "@/lib/fonts"
import logoReverse from "@/public/brand/alderline-logo-reverse.png"
import { site } from "@/lib/content/site"

const DIRECTION_CONTRACT = `<!--
THESIS: A premium architectural exterior company, not a contractor template. Night-lit homes, serif display and the logo's own blues carry quality; every page still makes the next step obvious.
OWN-WORLD: Cool white grounds (#f4f6f9) alternating with deep navy night bands (#08132a) from the logo; logo blue (#0b57d0 actions, #2880f8 accents, #6fb1ff on navy) is the only color. Gambetta serif display, Satoshi body, tracked uppercase eyebrows, 2px radii, hairline rules.
STORY: The visitor sees craftsmanship first, understands the four services and the Alderline Standard, sees how a project runs, and requests an estimate or calls.
FIRST VIEWPORT: Short first-visit curtain with the logo, lifting onto a full-bleed dusk photograph of a lit home under a navy scrim; left-aligned eyebrow, two-line serif H1 building word by word, one-line promise, blue Request an Estimate and a hairline secondary; trust bar on the bottom edge.
FORM: Client-supplied mock (Oct 2026) for layout and mood; palette held to the logo colors until the client asks otherwise.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`

const gaId = process.env.NEXT_PUBLIC_GA_ID
const adsId = process.env.NEXT_PUBLIC_GADS_ID
/**
 * Call tracking, two interchangeable options (docs/scope-implementation-plan.md B4):
 * - Google Ads website call conversions: a Google forwarding number replaces
 *   the phone number for ad visitors (NEXT_PUBLIC_GADS_PHONE_LABEL).
 * - A provider's number-swap script, e.g. CallRail (NEXT_PUBLIC_CALL_TRACKING_SCRIPT).
 * Both swap numbers in the browser only; the HTML source and business schema
 * keep the real number, so local SEO is unaffected.
 */
const adsPhoneLabel = process.env.NEXT_PUBLIC_GADS_PHONE_LABEL
const callTrackingScript = process.env.NEXT_PUBLIC_CALL_TRACKING_SCRIPT
/** One gtag.js load serves both GA4 and Google Ads */
const tagId = gaId ?? adsId
/*
 * Consent Mode v2 defaults: the audience is US-only, so storage is granted by
 * default. A consent banner, if ever needed, only has to call gtag('consent','update').
 * allow_enhanced_conversions lets the form send hashed email/phone with a lead.
 */
const gtagInit = [
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
  "gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});",
  "gtag('js',new Date());",
  gaId ? `gtag('config','${gaId}');` : "",
  adsId ? `gtag('config','${adsId}',{allow_enhanced_conversions:true});` : "",
  adsId && adsPhoneLabel
    ? `gtag('config','${adsId}/${adsPhoneLabel}',{phone_conversion_number:'${site.phone.display}'});`
    : "",
].join("")

/**
 * Arms scroll reveals only when JS runs, and disarms them if the motion
 * runtime never starts. `intro` also arms the first-visit logo curtain, but
 * only on desktop-width screens and never for ad traffic: on phones it held
 * back the largest paint (mobile Lighthouse 80 on Home, Nov 2026).
 */
const motionReadyScript = (intro: boolean) =>
  `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion-ready");setTimeout(function(){if(!window.__alderlineMotion)d.classList.remove("motion-ready")},6000);${
    intro
      ? `try{if(innerWidth>=1024&&!/[?&](gclid|gbraid|wbraid|utm_)/.test(location.search)&&!sessionStorage.getItem("alderline:intro")){sessionStorage.setItem("alderline:intro","1");d.classList.add("intro-on");setTimeout(function(){d.classList.remove("intro-on")},2600)}}catch(e){}`
      : ""
  }})();`

/**
 * The public site's <html> document: fonts, header, footer, motion and tags.
 * Shared by the (site) root layout and app/global-not-found.tsx, which
 * bypasses layouts. The Payload admin has its own root layout.
 */
export function SiteDocument({
  children,
  variant = "site",
}: {
  children: React.ReactNode
  /** "landing": Google Ads landing pages, with no navigation out */
  variant?: "site" | "landing"
}) {
  const landing = variant === "landing"
  /* eslint-disable @next/next/no-head-element, @next/next/no-before-interactive-script-outside-document --
     This is the App Router root document, rendered by the (site) root layout
     and global-not-found; the lint rules only recognise layout files. The
     inline script is verified to render in <head>. */
  return (
    <html lang="en-US" className={`${satoshi.variable} ${gambetta.variable}`} suppressHydrationWarning>
      <head>
        {/* Arms scroll reveals only when JS runs; disarms if the motion runtime never starts */}
        <Script id="motion-ready" strategy="beforeInteractive">
          {motionReadyScript(false /* brief v2: no first-visit logo curtain */)}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col pb-[calc(68px+env(safe-area-inset-bottom))] lg:pb-0">
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        <a
          href="#main"
          data-skip-link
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
          {landing ? <LandingHeader /> : <SiteHeader />}
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          {landing ? <LandingFooter /> : <SiteFooter />}
          <MobileCtaBar estimateHref={landing ? "#estimate" : undefined} />
          {site.features.instantEstimator ? <EstimatorDialog /> : null}
          <AttributionCapture />
          <MetaPixel />
          <MotionRoot />
        </ThemeProvider>
        <JsonLd data={businessSchema()} />
        {tagId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
              strategy="afterInteractive"
            />
            <Script id="gtag" strategy="afterInteractive">
              {gtagInit}
            </Script>
          </>
        ) : null}
        {callTrackingScript ? (
          <Script src={callTrackingScript} strategy="lazyOnload" />
        ) : null}
      </body>
    </html>
  )
}
