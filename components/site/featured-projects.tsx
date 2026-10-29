import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import type { Project } from "@/lib/content/types"
import { serviceName, townName } from "./project-grid"

/** Horizontal, snap-scrolling row of project covers on night bands */
export function FeaturedProjects({
  projects,
  className,
}: {
  projects: Project[]
  className?: string
}) {
  if (projects.length === 0) return null
  return (
    <ul
      data-reveal-stagger
      data-lenis-prevent-horizontal
      className={cn(
        "-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0",
        className
      )}
    >
      {projects.map((p) => (
        <li key={p.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
          <Link href={`/projects/${p.slug}`} className="group block">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-xs bg-night-2">
              <Image
                src={p.cover.src}
                alt={p.cover.alt}
                fill
                sizes="(min-width: 768px) 32vw, 82vw"
                className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
            </span>
            <span className="mt-4 flex items-start justify-between gap-4 border-b border-night-line pb-4">
              <span>
                <span className="block font-semibold">{p.title}</span>
                <span className="mt-1 block text-sm text-on-night-2">
                  {serviceName(p.service)} · {townName(p.town)}, IL
                </span>
              </span>
              <ArrowRight
                aria-hidden
                className="mt-1 size-4 shrink-0 text-brand-light transition-transform duration-500 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
