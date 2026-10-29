"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

/**
 * Header state. Every page opens on a dark hero, so the header starts
 * transparent with light text, turns solid once the page scrolls, and slides
 * away while scrolling down (back on any scroll up). Reduced motion keeps it
 * always visible.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const last = useRef(0)
  const pathname = usePathname()

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    const read = () => {
      frame = 0
      const y = window.scrollY
      setSolid(y > 24)
      const menuOpen = document.documentElement.dataset.menu === "open"
      if (!reduce && !menuOpen) {
        if (y > 320 && y > last.current + 4) setHidden(true)
        else if (y < last.current - 4 || y < 320) setHidden(false)
      }
      last.current = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [pathname])

  useEffect(() => {
    const onMenu = (e: Event) => {
      setMenuOpen((e as CustomEvent<boolean>).detail)
      setHidden(false)
    }
    window.addEventListener("alderline:menu", onMenu)
    return () => window.removeEventListener("alderline:menu", onMenu)
  }, [])

  return (
    <header
      data-solid={solid && !menuOpen}
      data-hidden={hidden}
      className="group/header fixed inset-x-0 top-0 z-40 transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[var(--ease-out-expo)] data-[hidden=true]:-translate-y-full data-[solid=false]:border-transparent data-[solid=false]:bg-transparent data-[solid=true]:border-b data-[solid=true]:border-line data-[solid=true]:bg-surface/97 data-[solid=true]:shadow-[0_18px_40px_-30px_rgba(8,19,42,0.45)]"
    >
      {children}
    </header>
  )
}
