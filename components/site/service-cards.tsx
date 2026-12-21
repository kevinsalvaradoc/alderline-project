import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { coreServices } from "@/lib/content/site"
import { serviceMenu } from "@/lib/nav"
import type { ImageRef, ServicePage } from "@/lib/content/types"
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
                {coreServices.find((c) => c.id === s.id)?.summary ?? s.summary}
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

/**
 * Home services with roof replacement leading (client request 1, Nov 2026):
 * one large roof replacement card beside the four core services.
 */
export function HomeServices({
  lead,
  image,
}: {
  lead: ServicePage
  /** Overrides the page hero photo, e.g. when that photo already shows above */
  image?: ImageRef
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
      <Link
        data-reveal
        href={`/${lead.path}`}
        data-spotlight
        className="spotlight group flex flex-col overflow-hidden rounded-xs border border-line bg-surface transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-40px_rgba(8,19,42,0.5)] md:col-span-2 lg:row-span-2"
      >
        <Photo
          image={image ?? lead.hero.image}
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="aspect-[16/10] rounded-none lg:aspect-auto lg:min-h-72 lg:flex-1"
          reveal
          zoom
        />
        <span className="flex flex-col p-7 md:p-9">
          <span className="font-display text-[2.1rem] leading-tight md:text-[2.6rem]">
            {lead.name}
          </span>
          <span className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">
            {lead.cardSummary}
          </span>
          <span className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] text-ink-3">
            {lead.stops.map((s) => (
              <span key={s} className="inline-flex items-center gap-2">
                <span aria-hidden className="h-px w-2.5 bg-brand" />
                {s}
              </span>
            ))}
          </span>
          <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-brand-ink">
            Roof replacement details
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
            />
          </span>
        </span>
      </Link>
      <ul data-reveal-stagger className="contents">
        {serviceMenu.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className="group flex h-full flex-col overflow-hidden rounded-xs border border-line bg-surface transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong"
            >
              <Photo
                image={s.image}
                sizes="(min-width: 1024px) 24vw, (min-width: 768px) 48vw, 100vw"
                className="aspect-[16/9] rounded-none"
                zoom
              />
              <span className="flex flex-1 flex-col p-5 pb-6">
                <span className="flex items-center justify-between gap-3 font-display text-[1.45rem] leading-tight">
                  {s.name}
                  <ArrowRight
                    aria-hidden
                    className="size-4 shrink-0 text-brand-ink transition-transform duration-500 group-hover:translate-x-1"
                  />
                </span>
                <span className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-2">
                  {coreServices.find((c) => c.id === s.id)?.summary ?? s.summary}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
