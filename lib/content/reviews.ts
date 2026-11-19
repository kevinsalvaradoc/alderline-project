import type { Review } from "./types"
import cms_reviews from "./cms/reviews.json"

/**
 * Verified customer reviews (client, Nov 2026: "structure the website so we
 * can easily add verified reviews as we collect them").
 *
 * Copy each review word for word from Google (or a signed note from the
 * customer) with their permission. Never edit, combine or invent one. To add
 * a review, append an object like this:
 *
 *   {
 *     name: "Maria G.",            // as the reviewer shows it on Google
 *     rating: 5,
 *     text: "Exact review text.",
 *     date: "2026-11-04",          // date of the review (YYYY-MM-DD)
 *     source: "Google",
 *     url: "https://g.co/...",     // optional: link to the review
 *     service: "roofing",          // optional
 *     town: "park-ridge-il",       // optional: only if known
 *     published: true,
 *   }
 *
 * As soon as one review is published, reviews appear on the home page, the
 * About page, matching town pages and /reviews (which also joins the sitemap).
 * Set published: false to hide one without deleting it.
 */
export const reviewsDefaults: Review[] = []

export const reviews: Review[] =
  (cms_reviews as unknown as Review[] | null) ?? reviewsDefaults

export const publishedReviews = () => reviews.filter((r) => r.published)
