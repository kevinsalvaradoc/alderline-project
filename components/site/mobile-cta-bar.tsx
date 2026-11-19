import { Phone } from "@phosphor-icons/react/dist/ssr"

import { CallLink, EstimateLink } from "./cta"

/** Fixed bottom bar on mobile: Call and Request an Estimate (brief 7.1) */
export function MobileCtaBar({ estimateHref }: { estimateHref?: string } = {}) {
  return (
    <div className="mobile-cta-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/97 pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid grid-cols-[1fr_1.4fr] gap-2 px-3 py-2.5">
        <CallLink
          position="mobile_bar"
          tone="outline"
          icon={false}
          className="h-12 w-full px-2"
        >
          <Phone aria-hidden />
          Call
        </CallLink>
        <EstimateLink
          position="mobile_bar"
          href={estimateHref}
          className="h-12 w-full px-3"
        >
          Request an Estimate
        </EstimateLink>
      </div>
    </div>
  )
}
