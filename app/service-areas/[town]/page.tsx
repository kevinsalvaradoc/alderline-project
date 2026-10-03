import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { coreServices, site } from "@/lib/content/site"
import { getTown, towns } from "@/lib/content/towns"
import { projectsByTown } from "@/lib/content/projects"
import { publishedReviews } from "@/lib/content/reviews"
import { serviceSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { AreaMap } from "@/components/site/area-map"
import {
  CtaBand,
  FaqList,
  PageHero,
  SectionHeading,
  PointList,
} from "@/components/site/blocks"
import { JsonLd } from "@/components/site/json-ld"
import { ProjectGrid } from "@/components/site/project-grid"
import { Paragraphs } from "@/components/site/rich-text"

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
        heading={town.heading}
        intro={town.intro[0]}
        position={`town_${town.slug}`}
        aside={<AreaMap current={town.slug} />}
      />

      {/* Intro and neighborhoods */}
      <section className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading title={town.housing.heading} />
        <div
          data-reveal
          style={{ "--reveal-delay": "90ms" } as React.CSSProperties}
        >
          <Paragraphs
            items={[...town.intro.slice(1), ...town.housing.body]}
            className="max-w-[64ch] text-lg leading-relaxed text-ink-2"
          />
          {town.neighborhoods?.length ? (
            <div className="mt-10">
              <h3 className="text-sm font-medium text-ink-3">
                Neighborhoods we cover
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {town.neighborhoods.map((n) => (
                  <li
                    key={n}
                    className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-ink-2"
                  >
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <PointList items={town.housing.issues} className="mt-12" />
        </div>
      </section>

      {/* Weather and permits */}
      <section className="bg-soft">
        <div className="shell grid gap-14 py-20 md:grid-cols-2 md:gap-16 md:py-28">
          {[town.weather, town.permits].map((block) => (
            <div key={block.heading} data-reveal>
              <h2 className="font-display text-[1.85rem] leading-tight font-semibold md:text-[2.4rem]">
                {block.heading}
              </h2>
              <Paragraphs
                items={block.body}
                className="mt-5 max-w-[60ch] leading-relaxed text-ink-2"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Services in this town */}
      <section className="shell py-20 md:py-28">
        <SectionHeading title={`Our services in ${town.name}`} />
        <ul data-reveal-stagger className="mt-10 border-t border-line">
          {coreServices.map((s) => (
            <li key={s.id} className="border-b border-line">
              <Link
                href={s.href}
                className="group grid gap-2 py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_auto] md:items-center md:gap-10"
              >
                <span className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="size-2 shrink-0 rounded-full bg-line-strong transition-colors group-hover:bg-blue"
                  />
                  <span className="font-display text-xl font-semibold group-hover:text-link md:text-2xl">
                    {s.name}
                  </span>
                </span>
                <span className="pl-6 leading-relaxed text-ink-2 md:pl-0">
                  {town.serviceNotes[s.id]}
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

      {townProjects.length > 0 ? (
        <section className="border-t border-line">
          <div className="shell py-20 md:py-28">
            <SectionHeading title={`Projects in ${town.name}`} />
            <ProjectGrid projects={townProjects} className="mt-12" />
          </div>
        </section>
      ) : null}

      {townReviews.length > 0 ? (
        <section className="shell py-20 md:py-28">
          <SectionHeading title={`Reviews from ${town.name}`} />
          <ul data-reveal-stagger className="mt-10 grid gap-8 md:grid-cols-2">
            {townReviews.map((r) => (
              <li key={r.name + r.date} className="border-t border-line pt-6">
                <p className="text-lg leading-relaxed">
                  &ldquo;{r.text}&rdquo;
                </p>
                <p className="mt-4 font-medium">{r.name}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <FaqList faqs={town.faqs} title={`${town.name} questions`} />

      {nearby.length > 0 ? (
        <section className="border-t border-line">
          <div className="shell flex flex-col gap-4 py-10 md:flex-row md:items-center md:gap-8">
            <h2 className="text-sm font-medium text-ink-3">Nearby</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {nearby.map((t) => (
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
