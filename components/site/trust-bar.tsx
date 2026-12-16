import {
  Buildings,
  ChatsCircle,
  FileText,
  MapPin,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { trustPoints } from "@/lib/content/site"

const icons = {
  craft: UsersThree,
  talk: ChatsCircle,
  doc: FileText,
  shield: ShieldCheck,
  pin: MapPin,
  building: Buildings,
}

/**
 * Brief v3 trust strip under the home hero: three true statements with
 * icons, on a light ground. Licensing and insurance live in the footer and
 * About page once verified, never here.
 */
export function TrustBar({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "grid gap-3 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line",
        className
      )}
    >
      {trustPoints().map((p) => {
        const Icon = icons[p.icon]
        return (
          <li
            key={p.label}
            className="flex items-center gap-3 text-[15px] leading-snug font-semibold text-ink sm:justify-center sm:px-4 md:gap-4 md:text-base"
          >
            <Icon
              weight="regular"
              aria-hidden
              className="size-6 shrink-0 text-action md:size-8"
            />
            {p.label}
          </li>
        )
      })}
    </ul>
  )
}
