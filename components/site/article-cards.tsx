import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import type { Article } from "@/lib/content/types"
import { Photo } from "./blocks"

export function ArticleCards({
  articles,
  className,
}: {
  articles: Article[]
  className?: string
}) {
  return (
    <ul
      data-reveal-stagger
      className={cn("grid gap-x-8 gap-y-14 md:grid-cols-3", className)}
    >
      {articles.map((a) => (
        <li key={a.slug}>
          <Link href={`/resources/${a.slug}`} className="group block">
            <Photo
              image={a.image}
              sizes="(min-width: 768px) 32vw, 100vw"
              className="aspect-[3/2]"
              zoom
            />
            <p className="eyebrow mt-6 text-brand-ink">
              {a.topic} · {a.readingMinutes} min read
            </p>
            <h3 className="mt-3 font-display text-[1.6rem] leading-[1.15] text-balance transition-colors group-hover:text-brand-ink">
              {a.title}
            </h3>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">
              {a.excerpt}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
              Read more
              <ArrowRight
                aria-hidden
                className="size-4 text-brand-ink transition-transform duration-500 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
