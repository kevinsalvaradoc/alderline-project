import type { Review } from "./types"

/** Real reviews only (brief section 9). Shown once site.reviewsEnabled is on. */
export const reviews: Review[] = []

export const publishedReviews = () => reviews.filter((r) => r.published)
