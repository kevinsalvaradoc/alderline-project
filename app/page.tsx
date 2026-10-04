import Link from "next/link"
import { ArrowRight, MapPin, ShieldCheck } from "@phosphor-icons/react/dist/ssr"

import { home } from "@/lib/content/home"
import { coreServices, values } from "@/lib/content/site"
import { getServicePage, roofingChildren } from "@/lib/content/services"
import { projects } from "@/lib/content/projects"
import type { ImageKey } from "@/lib/content/types"
import { pageMetadata } from "@/lib/seo"
import { AreaMap } from "@/components/site/area-map"
import {
  CtaBand,
  Photo,
  PointList,
  SectionHeading,
  StopList,
} from "@/components/site/blocks"
import { EstimatorTrigger } from "@/components/site/cta"
import { ProjectGrid } from "@/components/site/project-grid"
import { RouteCta } from "@/components/site/route-cta"

export const metadata = pageMetadata({ ...home.seo, path: "/" })

const serviceImages: Record<string, ImageKey> = {
  roofing: "roofing",
  siding: "siding",
  gutters: "gutters",
  "storm-damage-restoration": "storm",
}

export default function HomePage() {
  const featured = projects.slice(0, 3)
  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="bg-surface">
        <div className="shell grid gap-12 pt-10 pb-20 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:pb-28">
          <div className="hero-rise max-w-xl">
            <h1
              style={{ "--i": 0 } as React.CSSProperties}
              className="font-display text-[2.6rem] leading-[1.04] font-semibold text-balance sm:text-[3.2rem] lg:text-[3.6rem]"
            >
              {home.hero.heading}
            </h1>
            <p
              style={{ "--i": 1 } as React.CSSProperties}
              className="mt-6 text-lg leading-relaxed text-ink-2 md:text-xl md:leading-relaxed"
            >
              {home.hero.intro}
            </p>
            <div style={{ "--i": 2 } as React.CSSProperties} className="mt-10">
              <RouteCta position="home_hero" />
            </div>
          </div>

          <div className="relative">
            <Photo
              image="hero"
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="hero-photo aspect-[4/3] lg:aspect-[5/4]"
            />
            <Link
              href="/service-areas"
              className="hero-card group absolute right-4 bottom-4 left-4 hidden items-center gap-3 rounded-xl bg-surface/95 p-4 shadow-[0_12px_32px_-16px_rgba(15,18,22,0.35)] backdrop-blur-sm sm:right-auto sm:flex sm:max-w-[320px]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-tint text-link">
                <MapPin weight="fill" className="size-5" aria-hidden />
              </span>
              <span className="text-sm leading-snug">
                <span className="block font-semibold text-ink">
                  Chicago&apos;s northwest side
                </span>
                <span className="block text-ink-3 group-hover:text-ink-2">
                  Park Ridge, Des Plaines, Skokie, Norridge
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Services */}
      <section className="bg-soft">
        <div className="shell py-20 md:py-28">
          <SectionHeading
            title={home.services.heading}
            lead={home.services.lead}
          />
          <ul data-reveal-stagger className="mt-14 grid gap-6 md:grid-cols-2">
            {coreServices.map((service) => {
              const page = getServicePage(service.id)
              const links =
                service.id === "roofing"
                  ? roofingChildren.map((c) => ({
                      name: c.name,
                      href: `/${c.path}`,
                    }))
                  : []
              return (
                <li
                  key={service.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(15,18,22,0.25)]"
                >
                  <div className="overflow-hidden">
                    <Photo
                      image={serviceImages[service.id]}
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="aspect-[16/9] rounded-none transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="font-display text-2xl font-semibold">
                      <Link
                        href={service.href}
                        className="after:absolute after:inset-0"
                      >
                        {service.name}
                      </Link>
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink-2">
                      {service.summary}
                    </p>
                    {links.length ? (
                      <ul className="relative z-10 mt-5 flex flex-wrap gap-2">
                        {links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              className="inline-flex rounded-full bg-soft px-3 py-1.5 text-[13px] font-medium text-ink-2 transition-colors hover:bg-blue-tint hover:text-link"
                            >
                              {l.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : page?.stops?.length ? (
                      <p className="mt-5 text-sm text-ink-3">
                        {page.stops.join(" · ")}
                      </p>
                    ) : null}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-medium text-link">
                      Learn more
                      <ArrowRight
                        weight="bold"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ Instant estimate */}
      <section className="shell py-20 md:py-28">
        <div
          data-reveal
          className="grid gap-12 rounded-3xl bg-blue-tint px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16"
        >
          <div>
            <h2 className="max-w-[18ch] font-display text-[1.85rem] leading-[1.12] font-semibold text-balance md:text-[2.4rem]">
              {home.estimator.heading}
            </h2>
            <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-ink-2">
              {home.estimator.text}
            </p>
            <EstimatorTrigger
              position="home_estimator"
              size="lg"
              className="mt-8"
            >
              Start your Instant Roof Estimate
            </EstimatorTrigger>
          </div>
          <StopList items={[...home.estimator.steps]} />
        </div>
      </section>

      {/* ---------------------------------------------------- Why Alderline */}
      <section className="border-t border-line">
        <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading title={home.why.heading} />
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-2">
              {home.why.quote}
            </p>
            {home.warranty.text ? (
              <div
                data-reveal
                className="mt-8 flex gap-3 rounded-xl bg-soft p-5"
              >
                <ShieldCheck
                  weight="fill"
                  className="mt-0.5 size-5 shrink-0 text-link"
                  aria-hidden
                />
                <div className="text-[15px]">
                  <p className="font-semibold">{home.warranty.heading}</p>
                  <p className="mt-1 leading-relaxed text-ink-2">
                    {home.warranty.text}
                  </p>
                </div>
              </div>
            ) : null}
          </div>
          <PointList items={[...values]} columns />
        </div>
      </section>

      {/* ---------------------------------------------------- Featured work */}
      {featured.length > 0 ? (
        <section className="border-t border-line">
          <div className="shell py-20 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading title="Recent projects" />
              <Link href="/projects" className="font-medium text-link">
                All projects
              </Link>
            </div>
            <ProjectGrid projects={featured} className="mt-12" />
          </div>
        </section>
      ) : null}

      {/* ---------------------------------------------------- Service areas */}
      <section className="border-t border-line">
        <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.5fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading title={home.areas.heading} lead={home.areas.lead} />
            <Link
              href="/service-areas"
              className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-link"
            >
              See all service areas
              <ArrowRight weight="bold" className="size-4" aria-hidden />
            </Link>
          </div>
          <AreaMap />
        </div>
      </section>

      <CtaBand position="home_final" />
    </>
  )
}
