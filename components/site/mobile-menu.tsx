"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"
import { Phone } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { track } from "@/lib/analytics"
import { site } from "@/lib/content/site"
import { primaryNav, serviceMenu } from "@/lib/nav"
import { EstimateLink } from "./cta"

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const [lastPath, setLastPath] = useState(pathname)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the sheet after navigating
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  // Portal target exists only in the browser
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.dataset.menu = "open"
    window.dispatchEvent(new CustomEvent("alderline:menu", { detail: true }))
    window.__lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    // Keep keyboard focus inside the open menu: the page behind it is inert,
    // so Tab moves between the header controls and the menu links only
    const behind = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer, .mobile-cta-bar, [data-skip-link]")
    ).filter((el) => !el.inert)
    behind.forEach((el) => (el.inert = true))
    const toggle = toggleRef.current
    const focusFirst = window.setTimeout(() => {
      document.querySelector<HTMLElement>("#mobile-menu a[href]")?.focus({ preventScroll: true })
    }, 50)
    return () => {
      window.clearTimeout(focusFirst)
      behind.forEach((el) => (el.inert = false))
      const menu = document.getElementById("mobile-menu")
      // Back to the menu button, unless the visitor followed a link
      if (menu?.contains(document.activeElement) || document.activeElement === document.body) {
        toggle?.focus({ preventScroll: true })
      }
      delete root.dataset.menu
      window.dispatchEvent(new CustomEvent("alderline:menu", { detail: false }))
      window.__lenis?.start()
      document.body.style.overflow = prev
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const iconBtn =
    "grid size-11 place-items-center rounded-xs text-ink transition-colors hover:bg-soft group-data-[solid=false]/header:text-on-night group-data-[solid=false]/header:hover:bg-on-night/10"

  return (
    <div
      data-menu-open={open}
      className="relative z-50 ml-auto flex items-center gap-1 xl:hidden"
    >
      <a
        href={site.phone.href}
        data-tracked
        onClick={() => track("call_click", { position: "mobile_header" })}
        className={cn(iconBtn, open && "text-on-night")}
      >
        <Phone weight="regular" className="size-[22px]" aria-hidden />
        <span className="sr-only">Call {site.phone.display}</span>
      </a>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(iconBtn, open && "text-on-night")}
      >
        <span aria-hidden className="relative block h-3 w-6">
          <span
            className={cn(
              "absolute inset-x-0 top-0 h-px bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
              open && "translate-y-[5.5px] rotate-45"
            )}
          />
          <span
            className={cn(
              "absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
              open && "-translate-y-[5.5px] -rotate-45"
            )}
          />
        </span>
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {isClient
        ? createPortal(
            <div
              id="mobile-menu"
              data-open={open}
              inert={!open}
              data-lenis-prevent
              className={cn(
                "on-night fixed inset-0 z-30 overflow-y-auto bg-night text-on-night transition-[clip-path,visibility] duration-700 ease-[var(--ease-out-expo)] motion-reduce:transition-none xl:hidden",
                open
                  ? "visible [clip-path:inset(0_0_0_0)]"
                  : "invisible [clip-path:inset(0_0_100%_0)]"
              )}
            >
              <nav
                aria-label="Mobile"
                className="menu-stagger shell pt-28 pb-[calc(9rem+env(safe-area-inset-bottom))]"
              >
                <p className="eyebrow text-brand-light">Services</p>
                <ul className="mt-4">
                  {serviceMenu.map((s, i) => (
                    <li
                      key={s.href}
                      style={{ "--i": i } as React.CSSProperties}
                      className="border-b border-night-line"
                    >
                      <Link
                        href={s.href}
                        aria-current={pathname === s.href ? "page" : undefined}
                        className="block py-3.5 font-display text-[2rem] leading-tight aria-[current=page]:text-brand-light"
                      >
                        {s.name}
                      </Link>
                      {s.children.length ? (
                        <ul className="-mt-1 flex flex-wrap gap-x-5 gap-y-1 pb-4">
                          {s.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                aria-current={
                                  pathname === c.href ? "page" : undefined
                                }
                                className="block py-1.5 text-[15px] text-on-night-2 aria-[current=page]:text-brand-light"
                              >
                                {c.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
                <ul
                  className="mt-8 grid grid-cols-2 gap-x-6"
                  style={{ "--i": 5 } as React.CSSProperties}
                >
                  {primaryNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={
                          pathname === item.href ? "page" : undefined
                        }
                        className="flex min-h-12 items-center text-lg text-on-night-2 aria-[current=page]:text-brand-light"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-10 grid gap-3"
                  style={{ "--i": 6 } as React.CSSProperties}
                >
                  <EstimateLink position="mobile_menu" size="lg" />
                  <a
                    href={site.phone.href}
                    data-tracked
                    onClick={() =>
                      track("call_click", { position: "mobile_menu" })
                    }
                    className="flex h-14 items-center justify-center gap-2 rounded-xs border border-on-night/40 text-[15px] font-medium tabular"
                  >
                    <Phone aria-hidden className="size-[17px]" />
                    {site.phone.display}
                  </a>
                </div>
                <p
                  className="mt-8 text-sm text-on-night-2"
                  style={{ "--i": 7 } as React.CSSProperties}
                >
                  <span className="block">{site.baseLocation}</span>
                  <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center underline">
                    {site.email}
                  </a>
                </p>
              </nav>
            </div>,
            document.body
          )
        : null}
    </div>
  )
}
