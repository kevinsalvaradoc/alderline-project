import type { Field } from "payload"

import {
  articleFields,
  landingFields,
  projectFields,
  reviewFields,
  serviceFields,
  townFields,
} from "./collections/content"
import {
  aboutFields,
  contactFields,
  coverageFields,
  homeFields,
  insightsFields,
  photoLibraryFields,
  serviceAreasFields,
  siteFields,
} from "./globals"

/*
 * Which Payload collection or global feeds which lib/content snapshot file
 * (lib/content/cms/<file>.json), and the key that identifies a document when
 * seeding. Shared by scripts/seed-payload.ts and scripts/pull-content.ts.
 */
export const globalSources = [
  { slug: "site-settings", file: "site", fields: siteFields },
  { slug: "photo-library", file: "photos", fields: photoLibraryFields },
  { slug: "home", file: "home", fields: homeFields },
  { slug: "about", file: "about", fields: aboutFields },
  { slug: "contact", file: "contact", fields: contactFields },
  { slug: "insights", file: "insights", fields: insightsFields },
  { slug: "service-areas", file: "serviceAreas", fields: serviceAreasFields },
  { slug: "coverage", file: "coverage", fields: coverageFields },
] as const satisfies { slug: string; file: string; fields: Field[] }[]

export const collectionSources = [
  { slug: "services", file: "services", key: "path", fields: serviceFields },
  { slug: "towns", file: "towns", key: "slug", fields: townFields },
  { slug: "projects", file: "projects", key: "slug", fields: projectFields },
  { slug: "reviews", file: "reviews", key: null, fields: reviewFields },
  { slug: "articles", file: "articles", key: "slug", fields: articleFields },
  { slug: "landing-pages", file: "landing", key: "slug", fields: landingFields },
] as const satisfies {
  slug: string
  file: string
  key: string | null
  fields: Field[]
}[]
