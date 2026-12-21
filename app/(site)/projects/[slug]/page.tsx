import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { getProject, projects } from "@/lib/content/projects"
import { coreServices, offerService } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { projectSchema } from "@/lib/schema"
import { BeforeAfterSlider } from "@/components/site/before-after"
import {
  Breadcrumbs,
  CtaBand,
  Eyebrow,
} from "@/components/site/blocks"
import { Gallery } from "@/components/site/gallery"
import { HeroImage } from "@/components/site/hero-image"
import { JsonLd } from "@/components/site/json-ld"
import { serviceName, townName } from "@/components/site/project-grid"
import { Paragraphs } from "@/components/site/rich-text"

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  return p
    ? pageMetadata({
        title: p.town
          ? `${p.title} | ${townName(p.town)}, IL | Alderline Exteriors`
          : `${p.title} | Alderline Exteriors`,
        description: p.summary,
        path: `/projects/${p.slug}`,
        image: p.cover.src,
      })
    : {}
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()
  const i = projects.indexOf(p)
  const next = projects[(i + 1) % projects.length]
  const service = coreServices.find((s) => s.id === p.service)

  const facts = [
    ["Service", serviceName(p.service)],
    ...(p.propertyType ? [["Property", p.propertyType]] : []),
    ...(p.town ? [["Location", `${townName(p.town)}, IL`]] : []),
    ...(p.completed ? [["Completed", p.completed]] : []),
    ...(p.duration ? [["Time on site", p.duration]] : []),
  ]

  const solution = [...p.scope, ...(p.materials?.length ? [`Materials: ${p.materials.join(", ")}`] : [])]

  // Case study, brief v2 (Dec 2026): genuine Alderline work only. Unused
  // fields (condition, result, before/after, gallery) are simply hidden.
  return (
    <>
      <section className="bg-ground pt-28 md:pt-36">
        <div className="shell">
          <Breadcrumbs items={[{ name: "Projects", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]} />
          <Eyebrow className="mt-8">Projects / Case study</Eyebrow>
          <h1 className="mt-3 font-display text-[2.2rem] leading-[1.08] text-balance text-ink md:text-[3rem]">
            {p.title}
            {p.town ? `, ${townName(p.town)}, IL` : ""}
          </h1>
          <p className="mt-3 text-lg text-ink-3">
            {serviceName(p.service)}
            {p.materials?.length ? ` / ${p.materials[0]}` : ""}
          </p>
        </div>
        <div className="shell mt-10 grid gap-6 pb-16 md:pb-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xs bg-soft lg:aspect-auto lg:min-h-[460px]">
            <HeroImage src={p.cover.src} />
          </div>
          <aside aria-labelledby="details-heading" className="flex flex-col gap-6 rounded-xs border border-line bg-surface p-7">
            <h2 id="details-heading" className="text-2xl font-bold text-ink">Project details</h2>
            {!p.condition && !solution.length && !p.result ? (
              <p className="text-[16px] leading-relaxed text-ink">{p.summary}</p>
            ) : null}
            {p.condition ? (
              <div>
                <h3 className="text-sm font-semibold text-ink-3">The condition</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-ink">{p.condition}</p>
              </div>
            ) : null}
            {solution.length ? (
              <div>
                <h3 className="text-sm font-semibold text-ink-3">Our solution</h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[16px] leading-relaxed text-ink">
                  {solution.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {p.result ? (
              <div>
                <h3 className="text-sm font-semibold text-ink-3">The result</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-ink">{p.result}</p>
              </div>
            ) : null}
            <dl className="mt-auto grid gap-2 border-t border-line pt-5 text-[15px]">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {p.description.length ? (
        <section className="bg-surface">
          <div className="shell py-14 md:py-16">
            <Paragraphs className="max-w-[68ch] space-y-4 text-lg leading-relaxed text-ink-2" items={p.description} />
          </div>
        </section>
      ) : null}

      {p.beforeAfter?.length ? (
        <section className="bg-ground">
          <div className="shell py-14 md:py-16">
            <h2 className="font-display text-[1.8rem] text-ink md:text-[2.2rem]">Before and after</h2>
            <div className="mt-8 grid gap-10">
              {p.beforeAfter.map((pair) => (
                <BeforeAfterSlider key={pair.after.src} pair={pair} sizes="(min-width: 1320px) 1240px, 100vw" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {p.gallery.length ? (
        <section className="bg-surface">
          <div className="shell py-14 md:py-16">
            <h2 className="font-display text-[1.8rem] text-ink md:text-[2.2rem]">Gallery</h2>
            <Gallery photos={p.gallery} />
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-ground">
        <div className="shell flex flex-wrap items-center gap-x-8 gap-y-3 py-8 text-[17px] font-semibold">
          {service ? (
            <Link href={service.href} className="group inline-flex min-h-11 items-center gap-2 text-action">
              Related service: {service.name}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
          {next && next.slug !== p.slug ? (
            <Link href={`/projects/${next.slug}`} className="group inline-flex min-h-11 items-center gap-2 text-ink hover:text-action">
              Next project: {next.title}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
        </div>
      </section>

      <CtaBand position="project_final" service={offerService(p.service)} />
      <JsonLd data={projectSchema(p)} />
    </>
  )
}
