"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { CaretDown } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { primaryNav, serviceMenu } from "@/lib/nav"

const servicePrefixes = serviceMenu.map((s) => s.href)

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

/** Quiet underline under the active section */
function ActiveStop({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-blue transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)]",
        on ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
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
    "relative flex h-full items-center px-3 text-[15px] font-medium text-ink-2 transition-colors duration-200 hover:text-ink aria-[current=page]:text-ink"

  return (
    <nav aria-label="Main" className="hidden h-full items-stretch lg:flex">
      <div
        ref={wrapRef}
        className="relative flex"
        onMouseEnter={() => {
          if (closeTimer.current) clearTimeout(closeTimer.current)
          setOpen(true)
        }}
        onMouseLeave={() => {
          closeTimer.current = setTimeout(() => setOpen(false), 140)
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
        }}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className={cn(linkClass, "gap-1.5", servicesActive && "text-ink")}
        >
          Services
          <CaretDown
            weight="bold"
            aria-hidden
            className={cn(
              "size-3.5 transition-transform duration-200",
              open && "rotate-180"
            )}
          />
          <ActiveStop on={servicesActive} />
        </button>

        <div
          id={panelId}
          className={cn(
            "absolute top-full left-0 w-[620px] pt-px transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-out-expo)]",
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-1 opacity-0"
          )}
        >
          <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl border border-line bg-surface p-3 shadow-[0_24px_60px_-28px_rgba(15,18,22,0.22)]">
            <div>
              <Link
                href="/roofing"
                onClick={() => setOpen(false)}
                className="group block rounded-md p-3 transition-colors hover:bg-soft"
              >
                <span className="block text-[15px] font-semibold text-ink">
                  Roofing
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-ink-3">
                  {serviceMenu[0].summary}
                </span>
              </Link>
              <ul className="mt-1 ml-3 border-l border-line pl-3">
                {serviceMenu[0].children.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === c.href ? "page" : undefined}
                      className="block rounded-md px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-soft hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <ul>
              {serviceMenu.slice(1).map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    onClick={() => setOpen(false)}
                    aria-current={
                      isActive(pathname, s.href) ? "page" : undefined
                    }
                    className="group block rounded-md p-3 transition-colors hover:bg-soft"
                  >
                    <span className="block text-[15px] font-semibold text-ink">
                      {s.name}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink-3">
                      {s.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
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
            <ActiveStop on={active} />
          </Link>
        )
      })}
    </nav>
  )
}
