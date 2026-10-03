import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"
import logo from "@/public/brand/alderline-logo.png"
import logoReverse from "@/public/brand/alderline-logo-reverse.png"

export function Logo({
  reverse = false,
  className,
  priority = false,
}: {
  reverse?: boolean
  className?: string
  priority?: boolean
}) {
  return (
    <Link
      href="/"
      aria-label="Alderline Exteriors, home"
      className={cn("inline-flex shrink-0 rounded-sm", className)}
    >
      <Image
        src={logo}
        alt="Alderline Exteriors"
        priority={priority}
        sizes="(min-width: 1024px) 104px, 84px"
        className={cn("h-full w-auto", !reverse && "dark:hidden")}
        style={reverse ? { display: "none" } : undefined}
      />
      <Image
        src={logoReverse}
        alt={reverse ? "Alderline Exteriors" : ""}
        aria-hidden={reverse ? undefined : true}
        sizes="(min-width: 1024px) 104px, 84px"
        className={cn("h-full w-auto", !reverse && "hidden dark:block")}
      />
    </Link>
  )
}
