"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { ArrowUpRight, CaretDown } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { images } from "@/lib/content/images"
import { primaryNav, serviceMenu } from "@/lib/nav"

const servicePrefixes = serviceMenu.map((s) => s.href)

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

/** Hairline under the active section */
function ActiveRule({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-3 bottom-5 h-px origin-left bg-brand transition-transform duration-500 ease-[var(--ease-out-expo)] lg:bottom-6",
        on ? "scale-x-100" : "scale-x-0 group-hover/link:scale-x-100"
      )}
    />
  )
}

export function DesktopNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const wrapRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(null)
  /* Hover already opened the menu: the click that follows must not close it */
  const hoverOpened = useRef(false)
  const [lastPath, setLastPath] = useState(pathname)

  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    function onClick(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onClick)
    }
  }, [open])

  const servicesActive = servicePrefixes.some((p) => isActive(pathname, p))

  const linkClass =
    "group/link relative flex h-full items-center px-3 text-[15px] font-medium text-ink-2 transition-colors duration-300 hover:text-ink aria-[current=page]:text-ink group-data-[solid=false]/header:text-on-night/80 group-data-[solid=false]/header:hover:text-on-night group-data-[solid=false]/header:aria-[current=page]:text-on-night"

  return (
    <nav aria-label="Main" className="hidden h-full items-stretch lg:flex">
      <div
        ref={wrapRef}
        className="flex"
        onMouseEnter={() => {
          if (closeTimer.current) clearTimeout(closeTimer.current)
          if (!open) hoverOpened.current = true
          setOpen(true)
        }}
        onMouseLeave={() => {
          hoverOpened.current = false
          closeTimer.current = setTimeout(() => setOpen(false), 160)
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
        }}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            if (hoverOpened.current) {
              hoverOpened.current = false
              setOpen(true)
            } else setOpen((v) => !v)
          }}
          className={cn(linkClass, "gap-1.5")}
          data-active={servicesActive}
        >
          Services
          <CaretDown
            weight="regular"
            aria-hidden
            className={cn(
              "size-3.5 transition-transform duration-300",
              open && "rotate-180"
            )}
          />
          <ActiveRule on={servicesActive} />
        </button>

        {/* Full-width panel under the header */}
        <div
          id={panelId}
          className={cn(
            "absolute inset-x-0 top-full transition-[opacity,transform,visibility] duration-500 ease-[var(--ease-out-expo)]",
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          )}
        >
          <div className="border-y border-line bg-surface text-ink shadow-[0_40px_80px_-50px_rgba(8,19,42,0.6)]">
            <div className="shell grid grid-cols-[1fr_3fr] gap-12 py-10">
              <div>
                <p className="eyebrow text-brand-ink">Our services</p>
                <p className="mt-4 font-display text-[1.9rem] leading-[1.1]">
                  Complete exterior solutions.
                </p>
                <ul className="mt-6 space-y-1 border-l border-line pl-4">
                  {serviceMenu[0].children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={() => setOpen(false)}
                        aria-current={pathname === c.href ? "page" : undefined}
                        className="block py-1.5 text-[15px] text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-ink"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="grid grid-cols-4 gap-5">
                {serviceMenu.map((s, i) => (
                  <li
                    key={s.href}
                    style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
                    className={cn(
                      "transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]",
                      open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    )}
                  >
                    <Link
                      href={s.href}
                      onClick={() => setOpen(false)}
                      aria-current={
                        isActive(pathname, s.href) ? "page" : undefined
                      }
                      className="group/card block"
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-xs bg-soft">
                        <Image
                          src={images[s.image].src}
                          alt=""
                          fill
                          sizes="260px"
                          className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover/card:scale-105"
                        />
                      </span>
                      <span className="mt-3 flex items-center justify-between gap-2 text-[15px] font-semibold">
                        {s.name}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 text-brand-ink transition-transform duration-500 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                        />
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-ink-3">
                        {s.summary}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {primaryNav.map((item) => {
        const active = isActive(pathname, item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={linkClass}
          >
            {item.name}
            <ActiveRule on={active} />
          </Link>
        )
      })}
    </nav>
  )
}
