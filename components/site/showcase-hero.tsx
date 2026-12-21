import Image from "next/image"

import { site } from "@/lib/content/site"
import { keepShortWords } from "@/lib/utils"
import type { ImageAsset, ServiceId } from "@/lib/content/types"
import { Breadcrumbs, Eyebrow, type Crumb } from "./blocks"
import { CallLink, EstimateLink } from "./cta"

/**
 * Brief v3 hero: a full-bleed photograph with a navy gradient behind
 * left-aligned copy (desktop); on phones and tablets the photo sits above a
 * navy panel. Used by the homepage and the one-page service layouts.
 */
export function ShowcaseHero({
  id = "hero-heading",
  crumbs,
  eyebrow,
  heading,
  tagline,
  intro,
  image,
  position,
  service,
}: {
  id?: string
  crumbs?: Crumb[]
  eyebrow?: string
  heading: string
  tagline?: string
  intro: string
  image: ImageAsset
  position: string
  service?: ServiceId
}) {
  return (
    <section
      aria-labelledby={id}
      className="on-night relative isolate bg-night pt-[72px] text-on-night lg:flex lg:min-h-[min(720px,88dvh)] lg:items-center lg:pt-[84px]"
    >
      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[60%_center]"
        />
        {/* Phones/tablets: fade the photo into the navy copy panel below */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,var(--night)_100%)] lg:hidden" />
        {/* Desktop: navy gradient from the left, so the copy sits on solid tone */}
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(14_31_46/0.96)_0%,rgb(20_43_61/0.88)_34%,rgb(20_43_61/0.35)_62%,rgb(20_43_61/0)_82%)] lg:block"
        />
      </div>
      <div className="shell relative pt-2 pb-12 md:pb-16 lg:py-24">
        <div className="max-w-[36rem]">
          {crumbs ? (
            <div className="mb-6">
              <Breadcrumbs items={crumbs} onNight />
            </div>
          ) : null}
          {eyebrow ? <Eyebrow onNight>{eyebrow}</Eyebrow> : null}
          <h1 id={id} className="mt-5 font-display text-[2.4rem] leading-[1.04] md:text-[3.25rem] lg:text-[3.6rem]">
            {keepShortWords(heading)}
          </h1>
          {tagline ? (
            <p className="mt-3 font-display text-[1.6rem] leading-tight text-brand-light md:text-[2rem]">{tagline}</p>
          ) : null}
          <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-on-night-2 md:text-lg">{intro}</p>
          <div data-hero-actions className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <EstimateLink position={position} size="lg" service={service}>
              Request a Free Estimate
            </EstimateLink>
            <CallLink
              position={position}
              tone="night"
              size="lg"
              className="sm:border-0 sm:px-2 sm:hover:bg-transparent sm:hover:text-brand-light"
            >
              <span className="sr-only">Call </span>
              <span className="tabular">{site.phone.display}</span>
            </CallLink>
          </div>
        </div>
      </div>
    </section>
  )
}
