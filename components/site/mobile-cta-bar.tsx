"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Phone } from "@phosphor-icons/react/dist/ssr"

import { CallLink, EstimateLink } from "./cta"

/**
 * Fixed bottom bar on mobile: Call and Request a Free Estimate.
 * Brief v2: hidden on Contact, while a landing page's form (#estimate) is in
 * view, and while the menu is open (globals.css).
 */
export function MobileCtaBar({ estimateHref }: { estimateHref?: string } = {}) {
  const pathname = usePathname()
  const [formInView, setFormInView] = useState(false)

  useEffect(() => {
    if (!estimateHref?.startsWith("#")) return
    const target = document.getElementById(estimateHref.slice(1))
    if (!target) return
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), {
      // Hide once the form fills a real part of the screen, not when its top edge peeks in
      rootMargin: "0px 0px -35% 0px",
    })
    io.observe(target)
    return () => {
      io.disconnect()
      setFormInView(false)
    }
  }, [estimateHref, pathname])

  if (pathname === "/contact") return null
  return (
    <div
      data-hidden={formInView}
      inert={formInView}
      className="mobile-cta-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/97 pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-[var(--ease-out-expo)] data-[hidden=true]:translate-y-full lg:hidden"
    >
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
          Request a Free Estimate
        </EstimateLink>
      </div>
    </div>
  )
}
