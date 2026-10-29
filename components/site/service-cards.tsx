import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { coreServices } from "@/lib/content/site"
import { serviceMenu } from "@/lib/nav"
import { Photo } from "./blocks"

/** The four core services as image cards (home, 404, service areas) */
export function ServiceCards() {
  return (
    <ul
      data-reveal-stagger
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {serviceMenu.map((s) => (
        <li key={s.href}>
          <Link
            href={s.href}
            data-spotlight
            className="spotlight group flex h-full flex-col overflow-hidden rounded-xs border border-line bg-surface transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-40px_rgba(8,19,42,0.5)]"
          >
            <Photo
              image={s.image}
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
              className="aspect-[4/3] rounded-none"
              reveal
              zoom
            />
            <span className="flex flex-1 flex-col p-6 pb-7">
              <span className="font-display text-[1.6rem] leading-tight">
                {s.name}
              </span>
              <span className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-2">
                {coreServices.find((c) => c.id === s.id)?.summary}
              </span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-ink">
                Learn more
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
                />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
