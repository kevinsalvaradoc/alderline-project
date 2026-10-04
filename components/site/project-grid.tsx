import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { coreServices } from "@/lib/content/site"
import type { Project } from "@/lib/content/types"
import { towns } from "@/lib/content/towns"

export const serviceName = (id: string) =>
  coreServices.find((s) => s.id === id)?.name ?? id
export const townName = (slug: string) =>
  towns.find((t) => t.slug === slug)?.name ?? slug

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
      className={cn(
        "grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr]",
        className
      )}
    >
      {projects.map((p, i) => (
        <li key={p.slug} className={cn(i % 3 === 0 && "lg:row-span-2")}>
          <Link href={`/projects/${p.slug}`} className="group block">
            {p.photos[0] ? (
              <div
                className={cn(
                  "relative overflow-hidden rounded-2xl bg-soft",
                  i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
                )}
              >
                <Image
                  src={p.photos[0].src}
                  alt={p.photos[0].alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                />
              </div>
            ) : null}
            <h3 className="mt-4 text-xl font-semibold group-hover:text-link">
              {p.title}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-ink-3">
              {serviceName(p.service)} · {townName(p.town)}, IL
            </p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
