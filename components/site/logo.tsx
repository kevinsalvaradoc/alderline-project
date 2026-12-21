import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"
import logo from "@/public/brand/alderline-logo.png"
import logoReverse from "@/public/brand/alderline-logo-reverse.png"

/**
 * The client's logo, unchanged. The standard version sits on light grounds;
 * the reverse version (white wordmark, blue mark) sits on night bands, photos
 * and the dark theme.
 *
 * - default: standard in light theme, reverse in dark theme
 * - reverse: always the reverse version (night bands)
 * - header: reverse over the transparent hero, standard once the header is
 *   solid in the light theme
 */
export function Logo({
  variant = "default",
  className,
  priority = false,
}: {
  variant?: "default" | "reverse" | "header"
  className?: string
  priority?: boolean
}) {
  const standardClass = {
    default: "block dark:hidden",
    reverse: "hidden",
    header:
      "hidden group-data-[solid=true]/header:block dark:group-data-[solid=true]/header:hidden",
  }[variant]
  const reverseClass = {
    default: "hidden dark:block",
    reverse: "block",
    header:
      "block group-data-[solid=true]/header:hidden dark:group-data-[solid=true]/header:block",
  }[variant]
  return (
    <Link
      href="/"
      aria-label="Alderline Exteriors, home"
      className={cn("inline-flex shrink-0 rounded-xs", className)}
    >
      {variant !== "reverse" ? (
        <Image
          src={logo}
          alt=""
          // The header is always white (brief v2): this is its first-paint logo
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          sizes="120px"
          className={cn("h-full w-auto", standardClass)}
        />
      ) : null}
      <Image
        src={logoReverse}
        alt=""
        // In the header this one shows only while the mobile menu is open
        loading={priority && variant !== "header" ? "eager" : undefined}
        fetchPriority={priority && variant !== "header" ? "high" : undefined}
        sizes="120px"
        className={cn("h-full w-auto", reverseClass)}
      />
    </Link>
  )
}
