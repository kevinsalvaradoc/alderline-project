import {
  Buildings,
  ChatsCircle,
  FileText,
  MapPin,
  ShieldCheck,
  Ruler,
} from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { trustPoints } from "@/lib/content/site"

const icons = {
  craft: Ruler,
  talk: ChatsCircle,
  doc: FileText,
  shield: ShieldCheck,
  pin: MapPin,
  building: Buildings,
}

/** Four true statements under the hero. No badges we cannot back up. */
export function TrustBar({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-5 border-t border-on-night/15 pt-7 md:grid-cols-4",
        className
      )}
    >
      {trustPoints().map((p, i) => {
        const Icon = icons[p.icon]
        return (
          <li
            key={p.label}
            className="hero-fade flex items-center gap-3 text-sm text-on-night-2"
            style={{ "--i": 5 + i } as React.CSSProperties}
          >
            <Icon
              weight="light"
              aria-hidden
              className="size-6 shrink-0 text-brand-light"
            />
            {p.label}
          </li>
        )
      })}
    </ul>
  )
}
