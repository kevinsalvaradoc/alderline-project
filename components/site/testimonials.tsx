import { Star } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { site } from "@/lib/content/site"
import { towns } from "@/lib/content/towns"
import type { Review } from "@/lib/content/types"

/**
 * Real reviews only. Renders nothing until reviews.ts has published entries,
 * so no section is ever shown with invented quotes.
 */
export function Testimonials({
  reviews,
  className,
  links = true,
}: {
  reviews: Review[]
  className?: string
  /** Show the "Leave us a review" line (off where the page shows its own review buttons) */
  links?: boolean
}) {
  if (reviews.length === 0) return null
  return (
    <div className={className}>
      <ul data-reveal-stagger className="grid gap-5 md:grid-cols-3">
        {reviews.slice(0, 6).map((r) => (
          <li
            key={`${r.name}-${r.date}`}
            className="flex flex-col rounded-xs border border-line bg-surface p-7"
          >
            <p
              aria-label={`${r.rating} out of 5 stars`}
              className="flex gap-0.5 text-brand"
            >
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  aria-hidden
                  weight={i < r.rating ? "fill" : "regular"}
                  className="size-4"
                />
              ))}
            </p>
            <blockquote className="mt-5 flex-1 font-display text-[1.25rem] leading-snug">
              &ldquo;{r.text}&rdquo;
            </blockquote>
            <p className="mt-6 text-sm">
              <span className="font-semibold">{r.name}</span>
              <span className="text-ink-3">
                {[towns.find((t) => t.slug === r.town)?.name]
                  .filter(Boolean)
                  .map((x) => ` · ${x}`)
                  .join("")}
                {r.source ? " · " : ""}
                {r.source && r.url ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line-strong underline-offset-4 hover:text-ink"
                  >
                    {r.source} review
                  </a>
                ) : (
                  r.source
                )}
              </span>
            </p>
          </li>
        ))}
      </ul>
      {links && (site.googleWriteReviewUrl ?? site.googleReviewUrl) ? (
        <p className={cn("mt-8 text-[15px] text-ink-2")}>
          Worked with us?{" "}
          <a
            href={(site.googleWriteReviewUrl ?? site.googleReviewUrl) as string}
            className="font-medium text-ink underline decoration-brand underline-offset-4"
          >
            Leave us a review on Google
          </a>
        </p>
      ) : null}
    </div>
  )
}
