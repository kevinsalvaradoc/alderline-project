import Image from "next/image"
import Link from "next/link"
import { CaretRight, Check, Plus } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { images } from "@/lib/content/images"
import type { Faq, ImageKey, Point } from "@/lib/content/types"
import { breadcrumbSchema, faqSchema } from "@/lib/schema"
import { JsonLd } from "./json-ld"
import { Paragraphs, Text } from "./rich-text"
import { RouteCta } from "./route-cta"

/* ------------------------------------------------------------------ Photo */

export function Photo({
  image,
  className,
  sizes,
  priority,
}: {
  image: ImageKey
  className?: string
  sizes: string
  priority?: boolean
}) {
  const img = images[image]
  return (
    <figure
      className={cn("relative overflow-hidden rounded-2xl bg-soft", className)}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      {img.placeholder ? (
        <figcaption className="absolute top-3 left-3 rounded-full bg-surface/85 px-2.5 py-1 text-[11px] font-medium text-ink-2 backdrop-blur-sm">
          Placeholder photo
        </figcaption>
      ) : null}
    </figure>
  )
}

/* ------------------------------------------------------------ Breadcrumbs */

export type Crumb = { name: string; path: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-ink-3">
          {all.map((c, i) => {
            const last = i === all.length - 1
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="font-medium text-ink-2">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={c.path}
                      className="transition-colors hover:text-ink"
                    >
                      {c.name}
                    </Link>
                    <CaretRight
                      aria-hidden
                      className="size-3 text-line-strong"
                      weight="bold"
                    />
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  )
}

/* ------------------------------------------------------------- Scope tags */

/** What a page covers, as quiet pills */
export function ScopeLine({ stops }: { stops: string[] }) {
  return (
    <ul aria-label="What this covers" className="flex flex-wrap gap-2">
      {stops.map((s) => (
        <li
          key={s}
          className="rounded-full border border-line bg-surface px-3 py-1 text-[13px] font-medium text-ink-2"
        >
          {s}
        </li>
      ))}
    </ul>
  )
}

/* --------------------------------------------------------------- PageHero */

export function PageHero({
  crumbs,
  heading,
  intro,
  image,
  stops,
  position,
  aside,
  children,
}: {
  crumbs: Crumb[]
  heading: string
  intro: string
  image?: ImageKey
  stops?: string[]
  position: string
  aside?: React.ReactNode
  children?: React.ReactNode
}) {
  const split = Boolean(image || aside)
  return (
    <section className="border-b border-line bg-surface">
      <div
        className={cn(
          "shell grid gap-12 pt-10 pb-14 md:pt-14 md:pb-20",
          split && "lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16"
        )}
      >
        <div className="hero-rise max-w-2xl">
          <div style={{ "--i": 0 } as React.CSSProperties}>
            <Breadcrumbs items={crumbs} />
          </div>
          <h1
            style={{ "--i": 1 } as React.CSSProperties}
            className="mt-6 font-display text-[2.4rem] leading-[1.06] font-semibold text-balance md:text-[3.25rem]"
          >
            {heading}
          </h1>
          <p
            style={{ "--i": 2 } as React.CSSProperties}
            className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2"
          >
            <Text>{intro}</Text>
          </p>
          {stops?.length ? (
            <div style={{ "--i": 3 } as React.CSSProperties} className="mt-6">
              <ScopeLine stops={stops} />
            </div>
          ) : null}
          <div style={{ "--i": 4 } as React.CSSProperties} className="mt-9">
            <RouteCta position={`${position}_hero`} />
          </div>
          {children}
        </div>
        {image ? (
          <Photo
            image={image}
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="hero-photo aspect-[4/3] lg:aspect-[5/4]"
          />
        ) : (
          (aside ?? null)
        )}
      </div>
    </section>
  )
}

/* -------------------------------------------------------- Section heading */

export function SectionHeading({
  title,
  lead,
  className,
  as: Tag = "h2",
}: {
  title: string
  lead?: string
  className?: string
  as?: "h2" | "h3"
}) {
  return (
    <div data-reveal className={cn("max-w-2xl", className)}>
      <Tag className="font-display text-[1.85rem] leading-[1.12] font-semibold text-balance md:text-[2.4rem]">
        {title}
      </Tag>
      {lead ? (
        <p className="mt-4 text-lg leading-relaxed text-ink-2">
          <Text>{lead}</Text>
        </p>
      ) : null}
    </div>
  )
}

/* -------------------------------------------------------------- Step list */

/** A short numbered sequence (e.g. how the Instant Roof Estimate works) */
export function StopList({
  items,
  className,
}: {
  items: Point[]
  className?: string
}) {
  return (
    <ol data-reveal-stagger className={cn("grid gap-6", className)}>
      {items.map((p, i) => (
        <li key={p.title} className="flex gap-4">
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-sm font-semibold text-link shadow-[0_1px_2px_rgba(15,18,22,0.08)] ring-1 ring-line"
          >
            {i + 1}
          </span>
          <div className="pt-1">
            <h3 className="font-semibold text-ink">{p.title}</h3>
            <p className="mt-1 leading-relaxed text-ink-2">
              <Text>{p.text}</Text>
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/* ------------------------------------------------------------- Point list */

/** Unordered points with a small check, in one or two columns */
export function PointList({
  items,
  columns = false,
  className,
}: {
  items: Point[]
  columns?: boolean
  className?: string
}) {
  return (
    <ul
      data-reveal-stagger
      className={cn(
        "grid gap-x-10 gap-y-8",
        columns && "sm:grid-cols-2",
        className
      )}
    >
      {items.map((p) => (
        <li key={p.title} className="flex gap-3.5">
          <span
            aria-hidden
            className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue-tint text-link"
          >
            <Check weight="bold" className="size-3.5" />
          </span>
          <div>
            <h3 className="font-semibold text-ink">{p.title}</h3>
            <p className="mt-1 max-w-[56ch] leading-relaxed text-ink-2">
              <Text>{p.text}</Text>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/* ----------------------------------------------------------- Process line */

/**
 * Steps on one thin line. Across the page on wide screens when there are six
 * or fewer; down the page otherwise.
 */
export function ProcessLine({ steps }: { steps: Point[] }) {
  const across = steps.length <= 6
  return (
    <ol
      data-reveal-stagger
      className={cn(
        "grid max-w-2xl",
        across &&
          "xl:max-w-none xl:grid-cols-[repeat(var(--cols),minmax(0,1fr))] xl:gap-8"
      )}
      style={
        across ? ({ "--cols": steps.length } as React.CSSProperties) : undefined
      }
    >
      {steps.map((s, i) => {
        const last = i === steps.length - 1
        return (
          <li
            key={s.title}
            className={cn(
              "relative pb-10 pl-14 last:pb-0",
              across && "xl:pt-14 xl:pb-0 xl:pl-0"
            )}
          >
            {!last ? (
              <>
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-9 bottom-0 left-[17px] w-px bg-line-strong",
                    across && "xl:hidden"
                  )}
                />
                {across ? (
                  <span
                    aria-hidden
                    className="absolute top-[17px] left-11 hidden h-px w-[calc(100%-1.25rem)] bg-line-strong xl:block"
                  />
                ) : null}
              </>
            ) : null}
            <span
              aria-hidden
              className={cn(
                "absolute top-0 left-0 grid size-9 place-items-center rounded-full text-sm font-semibold tabular",
                last
                  ? "bg-blue text-white"
                  : "bg-surface text-ink ring-1 ring-line-strong"
              )}
            >
              {i + 1}
            </span>
            <h3 className="pt-1.5 font-semibold text-ink xl:pt-0">{s.title}</h3>
            <p className="mt-1.5 max-w-[52ch] leading-relaxed text-ink-2">
              <Text>{s.text}</Text>
            </p>
          </li>
        )
      })}
    </ol>
  )
}

/* -------------------------------------------------------------------- FAQ */

export function FaqList({
  faqs,
  title = "Questions homeowners ask",
}: {
  faqs: Faq[]
  title?: string
}) {
  if (faqs.length === 0) return null
  return (
    <section className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      <SectionHeading
        title={title}
        className="lg:sticky lg:top-32 lg:self-start"
      />
      <div
        data-reveal-stagger
        className="divide-y divide-line border-y border-line"
      >
        {faqs.map((f) => (
          <details key={f.question} className="faq group">
            <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-left text-[17px] font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              {f.question}
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-soft text-ink-2 transition-colors group-open:bg-blue-tint group-open:text-link">
                <Plus
                  weight="bold"
                  className="size-3.5 transition-transform duration-300 ease-[var(--ease-out-expo)] group-open:rotate-45"
                  aria-hidden
                />
              </span>
            </summary>
            <div className="max-w-[62ch] pr-12 pb-6 leading-relaxed text-ink-2">
              <Paragraphs items={[f.answer]} />
            </div>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  )
}

/* --------------------------------------------------------------- CTA band */

export function CtaBand({
  position,
  title = "Ready when you are",
  text = "See a roof price online now, send a short request, or call. However you start, you get clear findings and a written estimate.",
}: {
  position: string
  title?: string
  text?: string
}) {
  return (
    <section className="shell pb-20 md:pb-28">
      <div
        data-reveal
        className="grid gap-10 rounded-3xl bg-soft px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16"
      >
        <div>
          <h2 className="font-display text-[1.85rem] leading-[1.12] font-semibold text-balance md:text-[2.4rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ink-2">
            {text}
          </p>
        </div>
        <RouteCta position={position} className="lg:items-end" />
      </div>
    </section>
  )
}
