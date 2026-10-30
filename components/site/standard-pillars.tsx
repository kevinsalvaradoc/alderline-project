import {
  Broom,
  CalendarCheck,
  ChatsCircle,
  FileText,
  Handshake,
  Ruler,
} from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { values } from "@/lib/content/site"

const allIcons = {
  talk: ChatsCircle,
  handshake: Handshake,
  doc: FileText,
  ruler: Ruler,
  broom: Broom,
  calendar: CalendarCheck,
}
export type PillarIcon = keyof typeof allIcons

const defaultIcons: PillarIcon[] = [
  "talk",
  "handshake",
  "doc",
  "ruler",
  "broom",
  "calendar",
]

/**
 * Values with fine line icons in a hairline grid. Defaults to the six
 * Alderline Standard values; pages can pass their own (e.g. About's four).
 */
export function StandardPillars({
  items = values,
  icons = defaultIcons,
}: {
  items?: readonly { title: string; text: string }[]
  icons?: PillarIcon[]
}) {
  return (
    <ul
      data-reveal-stagger
      className={cn(
        "grid gap-px overflow-hidden rounded-xs border border-line bg-line sm:grid-cols-2",
        items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      )}
    >
      {items.map((v, i) => {
        const Icon = allIcons[icons[i] ?? "ruler"]
        return (
          <li
            key={v.title}
            data-spotlight
            className="spotlight group bg-surface p-8 transition-colors duration-500 hover:bg-ground md:p-10"
          >
            <Icon
              weight="thin"
              aria-hidden
              className="size-11 text-brand-ink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1"
            />
            <h3 className="mt-7 font-display text-[1.5rem] leading-tight">
              {v.title}
            </h3>
            <p className="mt-3 max-w-[40ch] text-[16.5px] leading-relaxed text-ink-2">
              {v.text}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
