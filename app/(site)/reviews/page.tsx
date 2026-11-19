import { publishedReviews } from "@/lib/content/reviews"
import { pageMetadata } from "@/lib/seo"
import { CtaBand, PageHero } from "@/components/site/blocks"
import { Testimonials } from "@/components/site/testimonials"

/* noindex and out of the sitemap until the first verified review is published */
export const metadata = pageMetadata({
  title: "Customer Reviews | Alderline Exteriors",
  description:
    "Verified reviews from property owners who have worked with Alderline Exteriors on roofing, siding and gutter projects in Chicago and nearby suburbs.",
  path: "/reviews",
  noindex: publishedReviews().length === 0,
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
