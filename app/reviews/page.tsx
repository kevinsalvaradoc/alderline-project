import { site } from "@/lib/content/site"
import { publishedReviews } from "@/lib/content/reviews"
import { pageMetadata } from "@/lib/seo"
import { CtaBand, PageHero } from "@/components/site/blocks"
import { townName } from "@/components/site/project-grid"

/* Built but hidden: not linked and noindex until the client switches it on (brief 3.11) */
export const metadata = pageMetadata({
  title: "Reviews | Alderline Exteriors",
  description: "What homeowners say about working with Alderline Exteriors.",
  path: "/reviews",
  noindex: !site.reviewsEnabled,
})

export default function ReviewsPage() {
  const reviews = publishedReviews()
  return (
    <>
      <PageHero
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
        heading="Reviews"
        intro="Real reviews from homeowners we have worked with."
        position="reviews"
      />
      <section className="shell py-16 md:py-24">
        {reviews.length === 0 ? (
          <p className="rounded-lg border border-dashed border-line-strong bg-surface p-10 text-lg text-ink-2">
            No reviews yet. This page stays hidden until real reviews are
            published.
          </p>
        ) : (
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {reviews.map((r) => (
              <li key={r.name + r.date} className="border-t border-line pt-6">
                <p className="sr-only">Rated {r.rating} out of 5</p>
                <p className="text-lg leading-relaxed">
                  &ldquo;{r.text}&rdquo;
                </p>
                <p className="mt-4 font-semibold">{r.name}</p>
                <p className="text-sm font-medium text-ink-3">
                  {townName(r.town)}, IL · {r.date}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CtaBand position="reviews_final" />
    </>
  )
}
