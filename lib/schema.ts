import { site } from "@/lib/content/site"
import type { Faq, TownPage } from "@/lib/content/types"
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
    image: `${site.url}/opengraph-image.png`,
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
