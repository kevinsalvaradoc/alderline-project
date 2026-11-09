import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { coreServices } from "@/lib/content/site"
import type { Project } from "@/lib/content/types"
import { towns } from "@/lib/content/towns"

export const serviceName = (id: string) =>
  coreServices.find((s) => s.id === id)?.name ?? id
export const townName = (slug: string) =>
  towns.find((t) => t.slug === slug)?.name ?? slug

/** "Siding · Park Ridge, IL · June 2026", leaving out whatever isn't known */
export const projectMeta = (p: Project, withDate = true) =>
  [
    serviceName(p.service),
    p.town ? `${townName(p.town)}, IL` : p.propertyType,
    withDate ? p.completed : undefined,
  ]
    .filter(Boolean)
    .join(" · ")

/** One project card: cover, title, service and town */
export function ProjectCard({
  project: p,
  tall,
  sizes = "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw",
}: {
  project: Project
  tall?: boolean
  sizes?: string
}) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block">
      <span
        className={cn(
          "relative block overflow-hidden rounded-xs bg-soft",
          tall ? "aspect-[4/5]" : "aspect-[4/3]"
        )}
      >
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
        {p.beforeAfter?.length ? (
          <span className="eyebrow absolute top-4 left-4 rounded-xs bg-night/80 px-2.5 py-1.5 text-[10px] text-on-night backdrop-blur">
            Before &amp; after
          </span>
        ) : null}
      </span>
      <span className="mt-5 flex items-start justify-between gap-4">
        <span>
          <span className="block font-display text-[1.5rem] leading-tight transition-colors group-hover:text-brand-ink">
            {p.title}
          </span>
          <span className="mt-1.5 block text-sm text-ink-3">
            {projectMeta(p)}
          </span>
        </span>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-5 shrink-0 text-brand-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  )
}

export function ProjectGrid({
  projects,
  className,
}: {
  projects: Project[]
  className?: string
}) {
  return (
    <ul
      data-reveal-stagger
      className={cn("grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3", className)}
    >
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} />
        </li>
      ))}
    </ul>
  )
}
