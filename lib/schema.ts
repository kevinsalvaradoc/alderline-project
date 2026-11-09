import { site } from "@/lib/content/site"
import { publishedReviews } from "@/lib/content/reviews"
import { towns } from "@/lib/content/towns"
import type { Article, Faq, Project, TownPage } from "@/lib/content/types"
import { stripPending } from "@/lib/seo"

const ORG_ID = `${site.url}/#business`

const townNames = ["Chicago", "Park Ridge", "Des Plaines", "Skokie", "Norridge"]

/**
 * RoofingContractor. Built as a service-area business without the street
 * address until the client confirms it can be public (brief 8 and 12.1).
 */
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email,
    logo: `${site.url}/brand/alderline-logo.png`,
    image: `${site.url}/images/work/shingle-roof-ridge-sunset.jpg`,
    ...(site.address.public
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            addressRegion: site.address.region,
            postalCode: site.address.postalCode,
            addressCountry: "US",
          },
        }
      : {}),
    areaServed: townNames.map((name) => ({
      "@type": "City",
      name: `${name}, IL`,
    })),
    knowsAbout: ["Roofing", "Siding", "Gutters", "Storm damage restoration"],
    ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
    ...reviewRating(),
  }
}

/** Only real, published reviews ever produce rating markup */
function reviewRating() {
  const reviews = publishedReviews()
  if (reviews.length === 0) return {}
  const avg = reviews.reduce((n, r) => n + r.rating, 0) / reviews.length
  return {
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: Number(avg.toFixed(1)),
      reviewCount: reviews.length,
      bestRating: 5,
    },
    review: reviews.slice(0, 10).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: r.date,
      reviewBody: r.text,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
  }
}

export function articleSchema(a: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.seo.description,
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    url: `${site.url}/resources/${a.slug}`,
    mainEntityOfPage: `${site.url}/resources/${a.slug}`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  }
}

export function projectSchema(p: Project) {
  const photos = [
    ...new Map(
      [p.cover, ...p.gallery, ...(p.beforeAfter ?? []).flatMap((x) => [x.before, x.after])].map(
        (ph) => [ph.src, ph]
      )
    ).values(),
  ]
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: `${site.url}/projects/${p.slug}`,
    creator: { "@id": ORG_ID },
    ...(p.town
      ? {
          locationCreated: {
            "@type": "Place",
            name: `${towns.find((t) => t.slug === p.town)?.name ?? p.town}, IL`,
          },
        }
      : {}),
    image: photos.map((ph) => ({
      "@type": "ImageObject",
      contentUrl: `${site.url}${ph.src}`,
      caption: ph.alt,
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  }
}

/** Pending answers are left out of FAQ schema. Returns null when nothing qualifies. */
export function faqSchema(faqs: Faq[]) {
  const ready = faqs.filter((f) => !f.pending && !/\[/.test(f.answer))
  if (ready.length === 0) return null
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ready.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: stripPending(f.answer) },
    })),
  }
}

export function serviceSchema(input: {
  name: string
  description: string
  path: string
  town?: TownPage
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: stripPending(input.description),
    url: `${site.url}${input.path}`,
    provider: { "@id": ORG_ID },
    areaServed: input.town
      ? { "@type": "City", name: `${input.town.name}, IL` }
      : townNames.map((name) => ({ "@type": "City", name: `${name}, IL` })),
  }
}
