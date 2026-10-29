import { site } from "@/lib/content/site"
import { publishedReviews } from "@/lib/content/reviews"
import { pageMetadata } from "@/lib/seo"
import { CtaBand, PageHero } from "@/components/site/blocks"
import { Testimonials } from "@/components/site/testimonials"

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
        eyebrow="What our clients say"
        heading="Trusted by homeowners across Chicago."
        intro="Real reviews from homeowners we have worked with."
        image="evening"
        position="reviews"
      />
      <section className="shell py-20 md:py-28">
        {reviews.length === 0 ? (
          <p className="text-lg text-ink-2">
            Reviews will appear here as homeowners share them.
          </p>
        ) : (
          <Testimonials reviews={reviews} />
        )}
      </section>
      <CtaBand position="reviews_final" />
    </>
  )
}
