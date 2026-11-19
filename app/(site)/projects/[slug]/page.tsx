import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { getProject, projects } from "@/lib/content/projects"
import { coreServices } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { projectSchema } from "@/lib/schema"
import { BeforeAfterSlider } from "@/components/site/before-after"
import {
  Breadcrumbs,
  HeroTitle,
  CtaBand,
  Eyebrow,
  NumberedPoints,
  SectionHeading,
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
    ...(p.materials?.length ? [["Materials", p.materials.join(", ")]] : []),
  ]

  return (
    <>
      {/* Cover hero */}
      <section className="on-night relative isolate flex min-h-[86svh] flex-col overflow-hidden bg-night text-on-night">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div
            data-parallax="8"
            className="hero-media absolute inset-x-0 -inset-y-[10%]"
          >
            <HeroImage src={p.cover.src} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-night/30" />
        </div>
        <div className="shell flex flex-1 flex-col justify-end pt-36 pb-14">
          <Breadcrumbs
            onNight
            items={[
              { name: "Projects", path: "/projects" },
              { name: p.title, path: `/projects/${p.slug}` },
            ]}
          />
          <HeroTitle
            lines={[p.title]}
            className="mt-8 max-w-[20ch] font-display text-[2.6rem] leading-[1.04] md:text-[4.4rem]"
          />
          <p
            className="hero-fade mt-6 max-w-[56ch] text-lg leading-relaxed text-on-night-2"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {p.summary}
          </p>
        </div>
      </section>

      {/* Story and facts */}
      <section className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <Eyebrow>The project</Eyebrow>
          <Paragraphs
            items={p.description}
            className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-2 [&>p:first-child]:font-display [&>p:first-child]:text-[1.5rem] [&>p:first-child]:leading-snug [&>p:first-child]:text-ink"
          />
          {p.scope.length ? (
            <ul
              data-reveal-stagger
              className="mt-12 grid gap-px sm:grid-cols-2"
            >
              {p.scope.map((s, n) => (
                <li
                  key={s}
                  className="flex gap-4 border-t border-line-strong py-5"
                >
                  <span className="font-display text-brand-ink tabular">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <aside data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[120px_1fr] gap-4 py-5">
                <dt className="pt-1 eyebrow text-[11px] text-ink-3">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3">
            {service ? (
              <Link
                href={service.href}
                className="group flex items-center justify-between border-b border-line py-3 text-[15px] font-medium"
              >
                More about {service.name.toLowerCase()}
                <ArrowRight
                  aria-hidden
                  className="size-4 text-brand-ink transition-transform group-hover:translate-x-1"
                />
              </Link>
            ) : null}
            {p.town ? (
              <Link
                href={`/service-areas/${p.town}`}
                className="group flex items-center justify-between border-b border-line py-3 text-[15px] font-medium"
              >
                Our work in {townName(p.town)}
                <ArrowRight
                  aria-hidden
                  className="size-4 text-brand-ink transition-transform group-hover:translate-x-1"
                />
              </Link>
            ) : null}
          </div>
        </aside>
      </section>

      {/* Case study: what made the job hard, in the client's own words */}
      {p.challenges?.length ? (
        <section className="border-t border-line bg-surface">
          <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
            <SectionHeading
              eyebrow="Challenges"
              title="What this job asked of us."
              className="lg:sticky lg:top-36 lg:self-start"
            />
            <NumberedPoints items={p.challenges} columns={2} />
          </div>
        </section>
      ) : null}

      {p.beforeAfter?.length ? (
        <section className="on-night bg-night text-on-night">
          <div className="shell py-20 md:py-28">
            <SectionHeading
              onNight
              eyebrow="Before & after"
              title="See the change."
            />
            <div className="mt-12 grid gap-12">
              {p.beforeAfter.map((pair) => (
                <div key={pair.after.src} data-reveal>
                  <BeforeAfterSlider
                    pair={pair}
                    sizes="(min-width: 1320px) 1240px, 100vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {p.gallery.length ? (
        <section className="shell py-20 md:py-28">
          <SectionHeading eyebrow="Gallery" title="From start to finish." />
          <div className="mt-12">
            <Gallery photos={p.gallery} />
          </div>
        </section>
      ) : null}

      {next && next.slug !== p.slug ? (
        <section className="border-t border-line">
          <Link
            href={`/projects/${next.slug}`}
            className="group shell flex items-center justify-between gap-8 py-14"
          >
            <span>
              <span className="eyebrow text-ink-3">Next project</span>
              <span className="mt-3 block font-display text-[2rem] leading-tight transition-colors group-hover:text-brand-ink md:text-[2.8rem]">
                {next.title}
              </span>
            </span>
            <ArrowRight
              aria-hidden
              className="size-8 shrink-0 text-brand-ink transition-transform duration-500 group-hover:translate-x-2"
            />
          </Link>
        </section>
      ) : null}

      <CtaBand position="project_final" service={p.service} />
      <JsonLd data={projectSchema(p)} />
    </>
  )
}
