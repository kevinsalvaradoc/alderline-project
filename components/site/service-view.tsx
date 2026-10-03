import Link from "next/link"

import { cn } from "@/lib/utils"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { values } from "@/lib/content/site"
import { roofingChildren } from "@/lib/content/services"
import { towns } from "@/lib/content/towns"
import type { ServicePage } from "@/lib/content/types"
import { serviceSchema } from "@/lib/schema"
import {
  CtaBand,
  FaqList,
  PageHero,
  ProcessLine,
  SectionHeading,
  PointList,
  type Crumb,
} from "./blocks"
import { AreaMap } from "./area-map"
import { JsonLd } from "./json-ld"
import { Paragraphs } from "./rich-text"

/** Same three trust points on every service page, worded like the About page */
const trustPoints = [values[0], values[1], values[2]]

export function ServiceView({ page }: { page: ServicePage }) {
  const isHub = page.path === "roofing"
  const crumbs: Crumb[] = page.path.startsWith("roofing/")
    ? [
        { name: "Roofing", path: "/roofing" },
        { name: page.name, path: `/${page.path}` },
      ]
    : [{ name: page.name, path: `/${page.path}` }]

  return (
    <>
      <PageHero
        crumbs={crumbs}
        heading={page.hero.heading}
        intro={page.hero.intro}
        image={page.hero.image}
        stops={page.stops}
        position={page.serviceId}
      />

      {isHub ? (
        <section className="shell pt-20 md:pt-28">
          <SectionHeading title="Choose your roofing service" />
          <ul data-reveal-stagger className="mt-10 border-t border-line">
            {roofingChildren.map((c) => (
              <li key={c.path} className="border-b border-line">
                <Link
                  href={`/${c.path}`}
                  className="group grid gap-2 py-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)_auto] md:items-center md:gap-10"
                >
                  <span className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="size-2 shrink-0 rounded-full bg-line-strong transition-colors group-hover:bg-blue"
                    />
                    <span className="font-display text-2xl font-semibold transition-colors group-hover:text-link">
                      {c.name}
                    </span>
                  </span>
                  <span className="pl-6 leading-relaxed text-ink-2 md:pl-0">
                    {c.hero.intro}
                  </span>
                  <ArrowRight
                    weight="bold"
                    aria-hidden
                    className="hidden size-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-link md:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="shell space-y-20 py-20 md:space-y-28 md:py-28">
        {page.sections.map((section) => (
          <section
            key={section.heading}
            className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
          >
            <SectionHeading
              title={section.heading}
              className="lg:sticky lg:top-32 lg:self-start"
            />
            <div
              data-reveal
              style={{ "--reveal-delay": "90ms" } as React.CSSProperties}
            >
              <Paragraphs
                items={section.body}
                className="max-w-[64ch] text-lg leading-relaxed text-ink-2"
              />
              {section.points?.length ? (
                <PointList items={section.points} columns className="mt-10" />
              ) : null}
            </div>
          </section>
        ))}
      </div>

      {page.process?.length ? (
        <section className="bg-soft">
          <div
            className={cn(
              "shell py-20 md:py-28",
              page.process.length > 6 &&
                "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
            )}
          >
            <SectionHeading
              title="How the work runs"
              lead="Every stop on the way, so you know what happens next before it happens."
              className={cn(
                page.process.length > 6 && "lg:sticky lg:top-32 lg:self-start"
              )}
            />
            <div className={cn(page.process.length <= 6 && "mt-12")}>
              <ProcessLine steps={page.process} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="shell grid gap-10 pt-20 md:pt-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading title="Working with Alderline" />
        <PointList items={trustPoints} />
      </section>

      <FaqList faqs={page.faqs} />

      <section className="border-t border-line">
        <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.6fr] lg:items-center">
          <div>
            <SectionHeading
              title={`${page.name} near you`}
              lead="Chicago's north and northwest side and the suburbs next door. Pick your town for local notes on housing, weather and permits."
            />
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {towns.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/service-areas/${t.slug}`}
                    className="font-medium underline decoration-line-strong underline-offset-4 hover:text-link hover:decoration-link"
                  >
                    {t.name}, IL
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:block">
            <AreaMap />
          </div>
        </div>
      </section>

      <CtaBand position={`${page.serviceId}_final`} />

      <JsonLd
        data={serviceSchema({
          name: page.name,
          description: page.seo.description,
          path: `/${page.path}`,
        })}
      />
    </>
  )
}
