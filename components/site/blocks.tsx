import Image from "next/image"
import Link from "next/link"
import { CaretRight, Plus } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { images } from "@/lib/content/images"
import type { Faq, ImageKey, Point, ServiceId } from "@/lib/content/types"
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
  reveal = false,
  zoom = false,
}: {
  image: ImageKey
  className?: string
  sizes: string
  priority?: boolean
  /** Clip-path wipe as it scrolls into view */
  reveal?: boolean
  /** Slow zoom when a parent `group` is hovered */
  zoom?: boolean
}) {
  const img = images[image]
  return (
    <figure
      data-image-reveal={reveal || undefined}
      className={cn("relative overflow-hidden rounded-xs bg-soft", className)}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        className={cn(
          "object-cover",
          zoom &&
            "transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
        )}
      />
    </figure>
  )
}

/* ---------------------------------------------------------------- Eyebrow */

export function Eyebrow({
  children,
  onNight,
  className,
}: {
  children: React.ReactNode
  onNight?: boolean
  className?: string
}) {
  return (
    <p
      data-eyebrow
      className={cn(
        "flex items-center gap-3 eyebrow",
        onNight ? "text-brand-light" : "text-brand-ink",
        className
      )}
    >
      <span
        aria-hidden
        data-eyebrow-line
        className="h-px w-8 bg-current opacity-70"
      />
      <span data-eyebrow-text>{children}</span>
    </p>
  )
}

/* -------------------------------------------------------------- HeroTitle */

/**
 * Display title split into words on the server, so every word can rise out of
 * its own mask at first paint (CSS only, no JS wait). Pass `lines` to force
 * line breaks; words keep counting across lines for one continuous cascade.
 */
export function HeroTitle({
  lines,
  className,
}: {
  lines: readonly string[]
  className?: string
}) {
  let w = 0
  return (
    <h1 className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((word, wi) => (
            <span key={wi}>
              <span className="hero-word">
                <span style={{ "--w": w++ } as React.CSSProperties}>
                  {word}
                </span>
              </span>
              {wi < line.split(" ").length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

/* ------------------------------------------------------------ Breadcrumbs */

export type Crumb = { name: string; path: string }

export function Breadcrumbs({
  items,
  onNight,
}: {
  items: Crumb[]
  onNight?: boolean
}) {
  const all = [{ name: "Home", path: "/" }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol
          className={cn(
            "flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]",
            onNight ? "text-on-night-2" : "text-ink-3"
          )}
        >
          {all.map((c, i) => {
            const last = i === all.length - 1
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? (
                  <span
                    aria-current="page"
                    className={onNight ? "text-on-night" : "text-ink"}
                  >
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={c.path}
                      className={cn(
                        "transition-colors",
                        onNight ? "hover:text-on-night" : "hover:text-ink"
                      )}
                    >
                      {c.name}
                    </Link>
                    <CaretRight aria-hidden className="size-3 opacity-50" />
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

/** What a page covers, as hairline tags */
export function ScopeLine({
  stops,
  onNight,
  label,
}: {
  stops: string[]
  onNight?: boolean
  /** Visible lead-in, e.g. "Pitched-roof replacement includes:" */
  label?: string
}) {
  const list = (
    <ul
      aria-label={label ?? "What this covers"}
      className="flex flex-wrap gap-2"
    >
      {stops.map((s) => (
        <li
          key={s}
          className={cn(
            "rounded-xs border px-3 py-1.5 text-[13px]",
            onNight
              ? "border-on-night/25 text-on-night-2"
              : "border-line-strong text-ink-2"
          )}
        >
          {s}
        </li>
      ))}
    </ul>
  )
  if (!label) return list
  return (
    <div>
      <p
        className={cn(
          "mb-3 text-[13px]",
          onNight ? "text-on-night-2" : "text-ink-3"
        )}
      >
        {label}
      </p>
      {list}
    </div>
  )
}

/* ----------------------------------------------------------- HeroBackdrop */

/**
 * Full-bleed photograph behind a night hero: parallax, pointer drift, a
 * directional navy scrim and a dim layer that deepens as the hero scrolls
 * away. The parent section needs `relative isolate overflow-hidden`.
 */
export function HeroBackdrop({ image }: { image: ImageKey }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <div
        data-parallax="8"
        className="hero-media absolute -inset-x-[3%] -inset-y-[10%]"
      >
        <div data-pointer className="absolute inset-0">
          <Image
            src={images[image].src}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,19,42,0.94)_0%,rgba(8,19,42,0.8)_42%,rgba(8,19,42,0.4)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night/80 to-transparent" />
      <div data-dim className="absolute inset-0 bg-night opacity-0" />
    </div>
  )
}

/* --------------------------------------------------------------- PageHero */

/**
 * Night hero for every inner page: a full-bleed photograph under a scrim, or
 * plain night when there is no image. The header floats over it.
 */
export function PageHero({
  crumbs,
  eyebrow,
  heading,
  intro,
  image,
  stops,
  stopsLabel,
  position,
  service,
  aside,
  children,
  actions = true,
}: {
  crumbs: Crumb[]
  eyebrow?: string
  heading: string
  intro: string
  image?: ImageKey
  stops?: string[]
  stopsLabel?: string
  position: string
  service?: ServiceId
  aside?: React.ReactNode
  children?: React.ReactNode
  actions?: boolean
}) {
  return (
    <section className="on-night relative isolate overflow-hidden bg-night text-on-night">
      {image ? <HeroBackdrop image={image} /> : null}
      <div
        className={cn(
          "shell grid gap-12 pt-36 pb-16 md:pt-44 md:pb-24",
          aside && "lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-20"
        )}
      >
        <div className="max-w-3xl">
          <div
            className="hero-fade"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <Breadcrumbs items={crumbs} onNight />
          </div>
          {eyebrow ? (
            <div
              className="hero-fade mt-10"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              <Eyebrow onNight>{eyebrow}</Eyebrow>
            </div>
          ) : null}
          <HeroTitle
            lines={[heading]}
            className={cn(
              "font-display text-[2.6rem] leading-[1.06] text-balance md:text-[4rem] lg:text-[4.6rem]",
              eyebrow ? "mt-5" : "mt-10"
            )}
          />
          <p
            className="hero-fade mt-7 max-w-[54ch] text-lg leading-relaxed text-on-night-2"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <Text>{intro}</Text>
          </p>
          {stops?.length ? (
            <div
              className="hero-fade mt-7"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              <ScopeLine stops={stops} label={stopsLabel} onNight />
            </div>
          ) : null}
          {actions ? (
            <div
              className="hero-fade mt-10"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              <RouteCta
                position={`${position}_hero`}
                service={service}
                onNight
              />
            </div>
          ) : null}
          {children}
        </div>
        {aside ? (
          <div
            className="hero-fade"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  )
}

/* -------------------------------------------------------- Section heading */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
  onNight,
  center,
  as: Tag = "h2",
}: {
  eyebrow?: string
  title: string
  lead?: string
  className?: string
  onNight?: boolean
  center?: boolean
  as?: "h2" | "h3"
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        center && "mx-auto text-center [&_.eyebrow]:justify-center",
        className
      )}
    >
      {eyebrow ? <Eyebrow onNight={onNight}>{eyebrow}</Eyebrow> : null}
      <Tag
        data-split
        className={cn(
          "font-display text-[2.15rem] leading-[1.08] text-balance md:text-[3.1rem]",
          eyebrow && "mt-5"
        )}
      >
        {title}
      </Tag>
      {lead ? (
        <p
          data-reveal
          className={cn(
            "mt-6 max-w-[58ch] text-lg leading-relaxed",
            center && "mx-auto",
            onNight ? "text-on-night-2" : "text-ink-2"
          )}
        >
          <Text>{lead}</Text>
        </p>
      ) : null}
    </div>
  )
}

/* ---------------------------------------------------------- Numbered list */

/** Numbered points with a hairline above each, in two or three columns */
export function NumberedPoints({
  items,
  className,
  onNight,
  columns = 3,
}: {
  items: readonly Point[]
  className?: string
  onNight?: boolean
  columns?: 2 | 3
}) {
  return (
    <ol
      data-reveal-stagger
      className={cn(
        "grid gap-x-10 gap-y-12 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        className
      )}
    >
      {items.map((p, i) => (
        <li
          key={p.title}
          className={cn(
            "border-t pt-6",
            onNight ? "border-night-line" : "border-line-strong"
          )}
        >
          <span
            aria-hidden
            className={cn(
              "font-display text-[15px] tabular",
              onNight ? "text-brand-light" : "text-brand-ink"
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
          <p
            className={cn(
              "mt-2 max-w-[48ch] text-[17px] leading-relaxed",
              onNight ? "text-on-night-2" : "text-ink-2"
            )}
          >
            <Text>{p.text}</Text>
          </p>
        </li>
      ))}
    </ol>
  )
}

/* ------------------------------------------------------------- Point list */

/** Unordered points with a brand tick rule, in one or two columns */
export function PointList({
  items,
  columns = false,
  className,
}: {
  items: readonly Point[]
  columns?: boolean
  className?: string
}) {
  return (
    <ul
      data-reveal-stagger
      className={cn(
        "grid gap-x-12 gap-y-9",
        columns && "sm:grid-cols-2",
        className
      )}
    >
      {items.map((p) => (
        <li key={p.title} className="relative pl-7">
          <span
            aria-hidden
            className="absolute top-[0.8em] left-0 h-px w-4 bg-brand"
          />
          <h3 className="font-semibold text-ink">{p.title}</h3>
          <p className="mt-1.5 max-w-[56ch] text-[17px] leading-relaxed text-ink-2">
            <Text>{p.text}</Text>
          </p>
        </li>
      ))}
    </ul>
  )
}

/* ----------------------------------------------------------- Process line */

/**
 * Steps down a vertical rule that draws itself as the section scrolls by.
 * Each step sits in a two-column row: number and title, then the text.
 */
export function ProcessLine({
  steps,
  onNight,
}: {
  steps: readonly Point[]
  onNight?: boolean
}) {
  return (
    <div className="relative">
      <span
        aria-hidden
        className={cn(
          "absolute top-2 bottom-2 left-[19px] w-px md:left-[23px]",
          onNight ? "bg-night-line" : "bg-line-strong"
        )}
      />
      <span
        aria-hidden
        data-draw="y"
        className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-brand md:left-[23px]"
      />
      <ol data-reveal-stagger className="relative grid gap-12 md:gap-14">
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-step
            className="grid grid-cols-[40px_1fr] gap-x-6 md:grid-cols-[48px_1fr_1.2fr] md:gap-x-10"
          >
            <span
              aria-hidden
              className={cn(
                "step-dot grid size-10 place-items-center rounded-full border font-display text-[15px] tabular md:size-12",
                onNight
                  ? "border-night-line bg-night text-brand-light"
                  : "border-line-strong bg-ground text-brand-ink"
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="self-center font-display text-[1.5rem] leading-tight md:text-[1.75rem]">
              {s.title}
            </h3>
            <p
              className={cn(
                "col-start-2 mt-2 max-w-[52ch] leading-relaxed md:col-start-3 md:mt-0 md:self-center",
                onNight ? "text-on-night-2" : "text-ink-2"
              )}
            >
              <Text>{s.text}</Text>
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* -------------------------------------------------------------------- FAQ */

export function FaqList({
  faqs,
  title = "Common questions",
  eyebrow = "FAQ",
}: {
  faqs: Faq[]
  title?: string
  eyebrow?: string
}) {
  if (faqs.length === 0) return null
  return (
    <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        className="lg:sticky lg:top-36 lg:self-start"
      />
      <div
        data-reveal-stagger
        className="divide-y divide-line-strong border-y border-line-strong"
      >
        {faqs.map((f) => (
          <details key={f.question} className="faq group">
            <summary className="flex min-h-[72px] items-center justify-between gap-8 py-6 text-left text-lg font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              {f.question}
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-ink-2 transition-colors duration-300 group-open:border-brand group-open:bg-brand group-open:text-white">
                <Plus
                  className="size-3.5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-open:rotate-45"
                  aria-hidden
                />
              </span>
            </summary>
            <div className="max-w-[62ch] pr-14 pb-7 leading-relaxed text-ink-2">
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

/** Closing band on every page, over a night photograph */
export function CtaBand({
  position,
  title = "Let’s Elevate Your Exterior.",
  text = "Whether it is a new roof, siding, gutters or a repair after a storm, start with an inspection and a written estimate you can read line by line.",
  image = "evening",
  service,
}: {
  position: string
  title?: string
  text?: string
  image?: ImageKey
  service?: ServiceId
}) {
  return (
    <section className="on-night relative isolate overflow-hidden bg-night text-on-night">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div data-parallax="12" className="absolute inset-x-0 -inset-y-[14%]">
          <Image
            src={images[image].src}
            alt=""
            fill
            sizes="100vw"
            quality={50}
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,19,42,0.95)_0%,rgba(8,19,42,0.82)_50%,rgba(8,19,42,0.55)_100%)]" />
      </div>
      <div className="shell grid gap-12 py-24 md:py-36 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <Eyebrow onNight>Start your project</Eyebrow>
          <h2
            data-split
            className="mt-6 font-display text-[2.6rem] leading-[1.04] text-balance md:text-[4.2rem]"
          >
            {title}
          </h2>
          <p
            data-reveal
            className="mt-6 max-w-[48ch] text-lg leading-relaxed text-on-night-2"
          >
            {text}
          </p>
        </div>
        <div data-reveal className="lg:justify-self-end">
          <RouteCta position={position} service={service} onNight />
        </div>
      </div>
    </section>
  )
}
