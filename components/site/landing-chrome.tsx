import Link from "next/link"

import { site } from "@/lib/content/site"
import { CallLink, EstimateLink } from "./cta"
import { HeaderShell } from "./header-shell"
import { Logo } from "./logo"

/**
 * Header for Google Ads landing pages: logo, phone and the estimate button,
 * no navigation. Every action stays on the page or starts a call.
 */
export function LandingHeader() {
  return (
    <HeaderShell>
      <div className="shell flex h-[72px] items-center gap-6 lg:h-[84px]">
        <Logo variant="header" priority className="h-11 lg:h-[52px]" />
        <div className="ml-auto flex items-center gap-2">
          <CallLink
            position="lp_header"
            tone="quiet"
            size="sm"
            className="px-3 group-data-[solid=false]/header:text-on-night/85 group-data-[solid=false]/header:hover:text-on-night"
          >
            <span className="sr-only">Call </span>
            <span className="hidden tabular sm:inline">{site.phone.display}</span>
          </CallLink>
          <EstimateLink
            position="lp_header"
            href="#estimate"
            size="sm"
            className="hidden lg:inline-flex"
          >
            Request a Free Estimate
          </EstimateLink>
        </div>
      </div>
    </HeaderShell>
  )
}

/** Minimal footer: who we are, the license line (225 ILCS 335/5) and privacy */
export function LandingFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="on-night bg-night text-on-night">
      <div className="shell grid gap-8 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Logo variant="reverse" className="h-12" />
          <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-on-night-2">
            {site.serviceAreaText}
          </p>
        </div>
        <a
          href={site.phone.href}
          className="font-display text-[1.9rem] tabular text-on-night transition-colors hover:text-brand-light"
        >
          {site.phone.display}
        </a>
      </div>
      <div className="border-t border-night-line">
        <div className="shell flex flex-col gap-3 py-6 text-[13px] text-on-night-2 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.legalName}.{" "}
            {site.licenseNumber ? (
              <span className="whitespace-nowrap">
                Illinois roofing license{" "}
                <span className="text-on-night tabular">
                  #{site.licenseNumber}
                </span>
                {site.licenseeName ? ` (${site.licenseeName})` : null}
              </span>
            ) : null}
          </p>
          <p className="flex gap-6">
            <Link href="/" className="inline-flex min-h-6 items-center hover:text-on-night">
              Main website
            </Link>
            <Link href="/privacy-policy" className="inline-flex min-h-6 items-center hover:text-on-night">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
