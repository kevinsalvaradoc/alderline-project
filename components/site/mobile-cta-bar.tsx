import { Phone } from "@phosphor-icons/react/dist/ssr"

import { CallLink, EstimateLink, EstimatorTrigger } from "./cta"

/** Fixed bottom bar on mobile with the three actions (brief 7.1) */
export function MobileCtaBar() {
  const item =
    "h-12 w-full px-2 text-[13.5px] leading-tight font-semibold whitespace-normal text-center"
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-[48px_1fr_1.25fr] gap-2 px-3 py-2.5">
        <CallLink
          position="mobile_bar"
          tone="outline"
          icon={false}
          className="h-12 w-12 px-0"
        >
          <Phone weight="bold" aria-hidden />
          <span className="sr-only">Call us</span>
        </CallLink>
        <EstimateLink
          position="mobile_bar"
          tone="outline"
          icon={false}
          className={item}
        >
          Request Estimate
        </EstimateLink>
        <EstimatorTrigger position="mobile_bar" icon={false} className={item}>
          Instant Roof Estimate
        </EstimatorTrigger>
      </div>
    </div>
  )
}
