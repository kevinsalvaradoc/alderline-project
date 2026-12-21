import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import type { Project } from "@/lib/content/types"
import { projectMeta } from "./project-grid"

/** Horizontal, snap-scrolling row of project covers (light grounds by default) */
export function FeaturedProjects({
  projects,
  className,
  onNight = false,
}: {
  projects: Project[]
  className?: string
  onNight?: boolean
}) {
  if (projects.length === 0) return null
  return (
    <ul
      data-reveal-stagger
      data-lenis-prevent-horizontal
      className={cn(
        "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:overflow-visible md:px-0",
        // Two projects share the row instead of leaving a blank third column
        projects.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3",
        className
      )}
    >
      {projects.map((p) => (
        <li key={p.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
          <Link href={`/projects/${p.slug}`} prefetch={false} className="group block">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-xs bg-soft">
              <Image
                src={p.cover.src}
                alt={p.cover.alt}
                fill
                sizes="(min-width: 768px) 32vw, 82vw"
                className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </span>
            <span className={cn("mt-4 flex items-start justify-between gap-4 border-b pb-4", onNight ? "border-night-line" : "border-line")}>
              <span>
                <span className={cn("block font-semibold", onNight ? "text-on-night" : "text-ink group-hover:text-action")}>{p.title}</span>
                <span className={cn("mt-1 block text-sm", onNight ? "text-on-night-2" : "text-ink-3")}>
                  {projectMeta(p, false)}
                </span>
              </span>
              <ArrowRight
                aria-hidden
                className={cn("mt-1 size-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1", onNight ? "text-brand-light" : "text-action")}
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
