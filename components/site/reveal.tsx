"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

declare global {
  interface Window {
    __alderlineReveal?: boolean
  }
}

const SELECTOR =
  "[data-reveal]:not(.is-revealed), [data-reveal-stagger]:not(.is-revealed)"

/**
 * One-time scroll reveals. Elements marked data-reveal / data-reveal-stagger
 * get .is-revealed when they enter the viewport; CSS does the motion.
 */
export function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    window.__alderlineReveal = true
    const root = document.documentElement
    if (!root.classList.contains("reveal-ready")) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed")
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    )

    const scan = () =>
      document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el))
    scan()
    // Catch content that mounts after navigation (view transitions, Suspense)
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])

  return null
}
