import {
  Broom,
  CalendarCheck,
  ChatsCircle,
  FileText,
  Handshake,
  Ruler,
} from "@phosphor-icons/react/dist/ssr"

import { values } from "@/lib/content/site"

const icons = [ChatsCircle, Handshake, FileText, Ruler, Broom, CalendarCheck]

/** The Alderline Standard: the client's six values with fine line icons */
export function StandardPillars() {
  return (
    <ul
      data-reveal-stagger
      className="grid gap-px overflow-hidden rounded-xs border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
    >
      {values.map((v, i) => {
        const Icon = icons[i] ?? Ruler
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
            <p className="mt-3 max-w-[40ch] leading-relaxed text-ink-2">
              {v.text}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
