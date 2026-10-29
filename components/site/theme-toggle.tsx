"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

/**
 * Light / dark switch. Both icons render on the server and CSS shows the
 * right one, so there is no hydration flash.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      type="button"
      onClick={() => {
        const next = resolvedTheme === "dark" ? "light" : "dark"
        const apply = () => {
          // Apply the class synchronously so the view transition captures it;
          // next-themes then persists the choice.
          document.documentElement.classList.toggle("dark", next === "dark")
          document.documentElement.style.colorScheme = next
          setTheme(next)
        }
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
        const start = document.startViewTransition?.bind(document) as
          ((arg: unknown) => unknown) | undefined
        if (!start || reduce) return apply()
        try {
          start({ update: apply, types: ["theme"] })
        } catch {
          // Older engines only accept the callback form (plain cross-fade)
          start(apply)
        }
      }}
      className={cn(
        "grid size-10 place-items-center rounded-xs text-ink-2 transition-[color,background-color,transform] duration-200 hover:bg-soft hover:text-ink active:scale-90 group-data-[solid=false]/header:text-on-night/85 group-data-[solid=false]/header:hover:bg-on-night/10 group-data-[solid=false]/header:hover:text-on-night",
        className
      )}
    >
      <Moon weight="regular" className="size-[19px] dark:hidden" aria-hidden />
      <Sun
        weight="regular"
        className="hidden size-[19px] dark:block"
        aria-hidden
      />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  )
}
