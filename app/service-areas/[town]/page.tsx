import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr"

import { coreServices, site } from "@/lib/content/site"
import { getTown, towns } from "@/lib/content/towns"
import { coverage } from "@/lib/content/service-areas"
import { projectsByTown } from "@/lib/content/projects"
import { publishedReviews } from "@/lib/content/reviews"
import { serviceSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { AreaMap } from "@/components/site/area-map"
import {
  CtaBand,
  Eyebrow,
  FaqList,
  NumberedPoints,
  PageHero,
  SectionHeading,
} from "@/components/site/blocks"
import { JsonLd } from "@/components/site/json-ld"
import { ProjectGrid } from "@/components/site/project-grid"
import { Paragraphs } from "@/components/site/rich-text"
import { Testimonials } from "@/components/site/testimonials"

export const dynamicParams = false

export function generateStaticParams() {
  return towns.map((t) => ({ town: t.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/service-areas/[town]">): Promise<Metadata> {
  const { town: slug } = await params
  const town = getTown(slug)
  return town
    ? pageMetadata({ ...town.seo, path: `/service-areas/${town.slug}` })
    : {}
}

export default async function TownPage({
  params,
}: PageProps<"/service-areas/[town]">) {
  const { town: slug } = await params
  const town = getTown(slug)
  if (!town) notFound()

  const townProjects = projectsByTown(town.slug)
  const townReviews = site.reviewsEnabled
    ? publishedReviews().filter((r) => r.town === town.slug)
    : []
  const nearby = town.nearby
    .map((s) => getTown(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Service Areas", path: "/service-areas" },
          { name: `${town.name}, IL`, path: `/service-areas/${town.slug}` },
        ]}
        eyebrow={`${town.name}, Illinois`}
        heading={town.heading}
        intro={town.intro[0]}
        image={town.image}
        position={`town_${town.slug}`}
        aside={<AreaMap current={town.slug} />}
      />

      {/* Housing and neighborhoods */}
      <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <SectionHeading eyebrow="The homes here" title={town.housing.heading} />
          {town.neighborhoods?.length ? (
            <div data-reveal className="mt-10">
              <p className="eyebrow text-[11px] text-ink-3">
                Neighborhoods we cover
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {town.neighborhoods.map((n) => (
                  <li
                    key={n}
                    className="rounded-xs border border-line-strong px-3 py-1.5 text-sm text-ink-2"
                  >
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <div data-reveal>
          <Paragraphs
            items={[...town.intro.slice(1), ...town.housing.body]}
            className="max-w-[62ch] text-lg leading-relaxed text-ink-2 [&>p:first-child]:font-display [&>p:first-child]:text-[1.4rem] [&>p:first-child]:leading-snug [&>p:first-child]:text-ink"
          />
        </div>
      </section>

      <section className="bg-surface">
        <div className="shell py-24 md:py-32">
          <SectionHeading
            eyebrow="What we look for"
            title={`Common issues on ${town.name} homes.`}
          />
          <NumberedPoints items={town.housing.issues} columns={2} className="mt-14" />
        </div>
      </section>

      {/* Weather and permits */}
      <section className="on-night bg-night text-on-night">
        <div className="shell grid gap-16 py-24 md:grid-cols-2 md:gap-20 md:py-32">
          {[
            { eyebrow: "Weather", ...town.weather },
            { eyebrow: "Permits", ...town.permits },
          ].map((block) => (
            <div key={block.heading}>
              <div data-reveal>
                <Eyebrow onNight>{block.eyebrow}</Eyebrow>
              </div>
              <h2
                data-split
                className="mt-5 font-display text-[1.9rem] leading-[1.12] md:text-[2.5rem]"
              >
                {block.heading}
              </h2>
              <Paragraphs
                items={block.body}
                className="mt-6 max-w-[60ch] leading-relaxed text-on-night-2"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Services in this town */}
      <section className="shell py-24 md:py-32">
        <SectionHeading
          eyebrow="Services"
          title={`Our services in ${town.name}.`}
        />
        <ul data-reveal-stagger className="mt-12 border-t border-line-strong">
          {coreServices.map((s) => (
            <li key={s.id} className="border-b border-line-strong">
              <Link
                href={s.href}
                className="group grid gap-3 py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_auto] md:items-center md:gap-12"
              >
                <span className="font-display text-[1.75rem] leading-tight transition-colors group-hover:text-brand-ink">
                  {s.name}
                </span>
                <span className="leading-relaxed text-ink-2">
                  {town.serviceNotes[s.id]}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="hidden size-6 text-brand-ink transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Residential and commercial coverage */}
      <section className="border-t border-line bg-surface">
        <div className="shell grid gap-10 py-16 md:py-20 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
          <SectionHeading
            eyebrow={`Properties in ${town.name}`}
            title={coverage.heading}
          />
          <div data-reveal className="grid gap-8 sm:grid-cols-2">
            {(
              [
                ["Residential", coverage.residential],
                ["Commercial", coverage.commercial],
              ] as const
            ).map(([label, items]) => (
              <div key={label}>
                <p className="eyebrow text-[11px] text-brand-ink">{label}</p>
                <ul className="mt-4 space-y-2.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="relative pl-5 text-[17px] leading-snug text-ink-2"
                    >
                      <span
                        aria-hidden
                        className="absolute top-[0.6em] left-0 h-px w-2.5 bg-brand"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {townProjects.length > 0 ? (
        <section className="border-t border-line">
          <div className="shell py-24 md:py-32">
            <SectionHeading eyebrow="Local work" title={`Projects in ${town.name}.`} />
            <ProjectGrid projects={townProjects} className="mt-12" />
          </div>
        </section>
      ) : null}

      {townReviews.length > 0 ? (
        <section className="border-t border-line">
          <div className="shell py-24 md:py-32">
            <SectionHeading eyebrow="Reviews" title={`From homeowners in ${town.name}.`} />
            <Testimonials reviews={townReviews} className="mt-12" />
          </div>
        </section>
      ) : null}

      <div className="border-t border-line">
        <FaqList faqs={town.faqs} title={`${town.name} questions`} />
      </div>

      {nearby.length > 0 ? (
        <section className="border-t border-line bg-surface">
          <div className="shell flex flex-col gap-6 py-12 md:flex-row md:items-center md:gap-12">
            <Eyebrow>Nearby</Eyebrow>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {nearby.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/service-areas/${t.slug}`}
                    className="font-display text-[1.4rem] underline decoration-line-strong underline-offset-[6px] transition-colors hover:text-brand-ink hover:decoration-brand"
                  >
                    {t.name}, IL
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand position={`town_${town.slug}_final`} />

      <JsonLd
        data={serviceSchema({
          name: `Roofing, siding, gutters and storm restoration in ${town.name}, IL`,
          description: town.seo.description,
          path: `/service-areas/${town.slug}`,
          town,
        })}
      />
    </>
  )
}
