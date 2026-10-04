import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import { galleryProjects, getProject } from "@/lib/content/projects"
import { pageMetadata } from "@/lib/seo"
import { CtaBand, PageHero } from "@/components/site/blocks"
import { serviceName, townName } from "@/components/site/project-grid"
import { Paragraphs } from "@/components/site/rich-text"

export const dynamicParams = false

export function generateStaticParams() {
  return galleryProjects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  return p
    ? pageMetadata({
        title: `${p.title} | ${townName(p.town)}, IL | Alderline`,
        description: p.summary,
        path: `/projects/${p.slug}`,
        noindex: p.sample,
      })
    : {}
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Projects", path: "/projects" },
          { name: p.title, path: `/projects/${p.slug}` },
        ]}
        heading={p.title}
        intro={p.summary}
        stops={[
          serviceName(p.service),
          `${townName(p.town)}, IL`,
          p.completed,
        ].filter(Boolean)}
        position="project"
      />
      <section className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.6fr]">
        <Paragraphs
          items={p.description}
          className="text-lg leading-relaxed text-ink-2"
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {p.photos.map((ph, i) => (
            <li
              key={ph.src}
              className={`relative overflow-hidden rounded-2xl bg-soft ${i === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"}`}
            >
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </section>
      <CtaBand position="project_final" />
    </>
  )
}
