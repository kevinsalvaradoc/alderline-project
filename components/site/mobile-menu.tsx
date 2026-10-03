"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"
import { List, Phone, X } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { track } from "@/lib/analytics"
import { site } from "@/lib/content/site"
import { primaryNav, serviceMenu } from "@/lib/nav"
import { ThemeToggle } from "./theme-toggle"

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const [lastPath, setLastPath] = useState(pathname)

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
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div className="ml-auto flex items-center gap-1 lg:hidden">
      <ThemeToggle className="size-11" />
      <a
        href={site.phone.href}
        onClick={() => track("call_click", { position: "mobile_header" })}
        className="grid size-11 place-items-center rounded-md text-ink transition-colors hover:bg-muted"
      >
        <Phone weight="bold" className="size-[22px]" aria-hidden />
        <span className="sr-only">Call {site.phone.display}</span>
      </a>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-md text-ink transition-colors hover:bg-muted"
      >
        {open ? (
          <X weight="bold" className="size-6" aria-hidden />
        ) : (
          <List weight="bold" className="size-6" aria-hidden />
        )}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {isClient
        ? createPortal(
            <div
              id="mobile-menu"
              data-open={open}
              inert={!open}
              className={cn(
                "fixed inset-x-0 top-[65px] bottom-0 z-30 overflow-y-auto bg-surface transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-expo)] motion-reduce:transition-none lg:hidden",
                open
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              )}
            >
              <nav
                aria-label="Mobile"
                className="menu-stagger shell pt-6 pb-36"
              >
                <p className="text-sm font-medium text-ink-3">Services</p>
                <ul className="mt-2">
                  {serviceMenu.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        aria-current={pathname === s.href ? "page" : undefined}
                        className="block py-2.5 text-[22px] font-semibold aria-[current=page]:text-link"
                      >
                        {s.name}
                      </Link>
                      {s.children.length ? (
                        <ul className="mb-2 ml-1 border-l border-line pl-4">
                          {s.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                aria-current={
                                  pathname === c.href ? "page" : undefined
                                }
                                className="block py-2 text-[17px] text-ink-2 aria-[current=page]:font-semibold aria-[current=page]:text-link"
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
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {primaryNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={
                          pathname === item.href ? "page" : undefined
                        }
                        className={cn(
                          "flex min-h-14 items-center text-lg font-medium aria-[current=page]:text-link"
                        )}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-ink-3">{site.baseLocation}</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-block text-ink-2 underline"
                >
                  {site.email}
                </a>
              </nav>
            </div>,
            document.body
          )
        : null}
    </div>
  )
}
