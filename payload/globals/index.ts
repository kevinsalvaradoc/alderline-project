import type { Field, GlobalConfig } from "payload"

import { anyone, signedIn } from "../access"
import {
  area,
  array,
  bool,
  COPY_HELP,
  faqs,
  group,
  image,
  list,
  paras,
  points,
  select,
  seo,
  text,
  titleText,
} from "../fields"
import { PUBLISH_NOTE, publishGlobal } from "../hooks/publish"

/*
 * Singletons. Each mirrors an export in lib/content/ key for key (see
 * payload/transform.ts); `custom.keepNull` fields stay null when emptied so
 * the site can tell "not supplied yet" apart from a default.
 */

const SERVICE_IDS = [
  { label: "Roofing", value: "roofing" },
  { label: "Siding", value: "siding" },
  { label: "Gutters", value: "gutters" },
  { label: "Storm Damage (retired)", value: "storm-damage-restoration" },
  { label: "Interior Restoration", value: "interior-restoration" },
]

const nullable = { custom: { keepNull: true } }

function contentGlobal(config: Omit<GlobalConfig, "access" | "hooks">): GlobalConfig {
  return {
    ...config,
    admin: {
      group: "Website",
      ...config.admin,
      description: [config.admin?.description, PUBLISH_NOTE].filter(Boolean).join(" "),
    } as GlobalConfig["admin"],
    access: { read: anyone, update: signedIn },
    hooks: { afterChange: [publishGlobal] },
  }
}

/* -------------------------------------------------------- Site settings */

export const siteFields: Field[] = [
  {
    type: "tabs",
    tabs: [
      {
        label: "Business",
        fields: [
          text("name", { required: true }),
          text("legalName", { required: true }),
          group("phone", [text("display", { required: true, admin: { description: "As shown, e.g. (773) 453-4770." } })]),
          text("email", { required: true }),
          group("address", [
            text("street"),
            text("city"),
            text("region"),
            text("postalCode"),
            bool("public", {
              admin: { description: "Show the street address on the site. Off = service-area business." },
            }),
          ]),
          text("hours", { ...nullable, admin: { description: "e.g. Mon–Fri 8am–6pm, Sat 9am–2pm. Empty = not shown." } }),
          area("serviceAreaText", { required: true }),
          text("baseLocation"),
          area("mission"),
        ],
      },
      {
        label: "License & credentials",
        description:
          "Only enter what is verified in writing. Illinois law (225 ILCS 335/5) requires the roofing license number on advertising.",
        fields: [
          text("licenseNumber", { ...nullable, label: "Roofing license number", admin: { description: 'Leave empty until the official license is issued. Once set, every page footer, the About page and the roofing ad pages show "Illinois roofing contractor: [licensee] | License No. [number]". It also switches on the roofing offers: the roofing page\'s "Request a Free Estimate" buttons and the /estimate/roofing ad page (while empty they read "Ask About Roofing" and the ad page redirects to /roofing). Consider updating the Roofing page SEO title at the same time.' } }),
          text("licenseeName", { ...nullable, label: "Registered licensee name", admin: { description: "Exactly as on the license. Shown with the license number; never shown on its own." } }),
          area("warrantyText", { ...nullable, admin: { description: "Shows on About and the roof replacement page once set." } }),
          group("credentials", [
            bool("insured"),
            area("insuranceText", nullable),
            list("certifications"),
            list("manufacturers"),
          ]),
        ],
      },
      {
        label: "Links & features",
        fields: [
          array("social", [text("label", { required: true }), text("href", { required: true })]),
          text("googleReviewUrl", { ...nullable, label: "Google reviews page", admin: { description: 'Your Google Business Profile reviews link. Shows the "Read Google Reviews" button once set.' } }),
          text("googleWriteReviewUrl", { ...nullable, label: "Google write-a-review link", admin: { description: 'The "Ask for reviews" link from your Google Business Profile. Shows the "Leave a Review" button once set.' } }),
          group("features", [
            bool("instantEstimator", {
              label: "Instant Roof Estimate (Roofr)",
              admin: { description: "Turn on once Roofr pricing is set up." },
            }),
          ]),
        ],
      },
      {
        label: "Shared lists",
        description: "Used on several pages. " + COPY_HELP,
        fields: [
          array("trustPoints", [
            select("icon", ["craft", "talk", "doc", "shield", "pin", "building"], { required: true }),
            text("label", { required: true }),
          ], { admin: { description: "Short statements under the home hero. Never claim what isn't true yet." } }),
          points("projectProcess", { label: "How It Works steps (homepage)" }),
          points("values", { label: "The Alderline Standard" }),
          array("coreServices", [
            // "id" is reserved for Payload's row id
            select("serviceId", SERVICE_IDS, { required: true, custom: { dataKey: "id" } }),
            text("name", { required: true }),
            text("href", { required: true }),
            area("summary", { required: true }),
          ], { label: "Core services (cards and menus)" }),
        ],
      },
    ],
  },
]

export const SiteSettings = contentGlobal({
  slug: "site-settings",
  label: "Site settings",
  admin: { description: "Business details used on every page." },
  fields: siteFields,
})

/* -------------------------------------------------------- Photo library */

/** Fixed photo slots used by name in page layouts (lib/content/images.ts) */
export const PHOTO_SLOTS: { key: string; label: string }[] = [
  { key: "hero", label: "Home hero" },
  { key: "roofing", label: "Roofing" },
  { key: "roofReplacement", label: "Roof replacement" },
  { key: "roofRepair", label: "Roof repair" },
  { key: "flatRoofing", label: "Flat roofing" },
  { key: "siding", label: "Siding" },
  { key: "gutters", label: "Gutters" },
  { key: "storm", label: "Storm damage" },
  { key: "about", label: "About hero" },
  { key: "contact", label: "Contact hero" },
  { key: "evening", label: "Evening roof" },
  { key: "estate", label: "Page-not-found hero" },
  { key: "stormDamage", label: "Storm damage detail" },
  { key: "gutterDetail", label: "Gutter detail" },
  { key: "gutterHome", label: "Gutters on a home" },
  { key: "sidingVinyl", label: "Vinyl siding" },
  { key: "sidingFiberCement", label: "Fiber cement siding" },
  { key: "flatParapet", label: "Flat roof with parapet" },
  { key: "sidingWood", label: "Wood siding" },
  { key: "sidingMetal", label: "Metal siding" },
  { key: "sidingStone", label: "Stone & brick veneer" },
  { key: "interior", label: "Interior restoration" },
  { key: "homeRoofing", label: "Home: roofing card" },
  { key: "homeSiding", label: "Home: siding card" },
  { key: "sidingHero", label: "Siding hero" },
  { key: "sidingInstall", label: "Siding: installation section" },
  { key: "sidingRepair", label: "Siding: repairs section" },
  { key: "projectsHero", label: "Projects page hero" },
  { key: "gutterGuard", label: "Gutters: gutter guards section" },
  { key: "roofRepairWork", label: "Roofing: roof repairs section" },
  { key: "guttersHero", label: "Gutters hero" },
  { key: "gutterSeamless", label: "Gutters: installation section" },
  { key: "fascia", label: "Gutters: fascia section" },
  { key: "soffit", label: "Siding: soffit, fascia and trim section" },
  { key: "interiorRoom", label: "Interior restoration hero" },
  { key: "ceilingRepair", label: "Home: interior restoration band" },
  { key: "painting", label: "Interior: painting and insulation section" },
  { key: "flooring", label: "Interior: flooring section" },
  { key: "trimCarpentry", label: "Interior: trim and finish carpentry section" },
]

export const photoLibraryFields: Field[] = [
  {
    type: "tabs",
    tabs: [
      {
        label: "Page photos",
        description: "Photos the page layouts use by name. Replace any stock placeholder with a real Alderline photo.",
        fields: PHOTO_SLOTS.map((s) => image(s.key, { label: s.label })),
      },
      {
        label: "Job-site photo wall",
        description: "Real job photos shown on the Projects page that aren't part of a project write-up.",
        fields: [array("workPhotos", [image("photo", { required: true }), select("service", SERVICE_IDS, { required: true })])],
      },
    ],
  },
]

export const PhotoLibrary = contentGlobal({
  slug: "photo-library",
  label: "Photo library",
  fields: photoLibraryFields,
})

/* ---------------------------------------------------------------- Pages */

const sectionHead = (name: string, extra: Field[] = [], label?: string) =>
  group(name, [text("eyebrow"), text("heading"), area("lead"), ...extra], label ? { label } : {})

export const homeFields: Field[] = [
  seo(),
  group("hero", [
    text("eyebrow"),
    list("lines", { required: true, admin: { description: "Each entry is one line of the headline." } }),
    area("intro", { required: true }),
    text("image", { admin: { description: 'Photo slot name, e.g. "hero" (Photo library).' } }),
    group("secondary", [text("label"), text("href")], { label: "Second button" }),
  ]),
  group("proof", [text("eyebrow"), text("heading"), area("lead"), text("projectSlug")], { label: "Real roof replacement" }),
  sectionHead("services", [
    array("cards", [
      text("title", { required: true }),
      area("text", { required: true }),
      text("href", { required: true }),
      text("image", { admin: { description: 'Photo slot name, e.g. "roofing" (Photo library).' } }),
    ], { label: "Service cards", admin: { description: "The three primary service cards." } }),
  ]),
  group("interior", [
    text("heading"),
    area("text"),
    text("href"),
    text("image", { admin: { description: 'Photo slot name, e.g. "roofRepair" (Photo library).' } }),
  ], { label: "Interior Restoration band" }),
  sectionHead("standard", [points("points")], "The Alderline difference"),
  sectionHead("process", [], "How it works (the steps are in Site settings > How It Works steps)"),
  group("craft", [text("eyebrow"), text("heading"), area("text"), points("points")], { label: "In the details" }),
  sectionHead("projects"),
  group("reviews", [text("eyebrow"), text("heading"), area("lead")], { label: "Customer reviews" }),
  sectionHead("areas", [text("languages")]),
  faqs("faqs", { label: "FAQs (up to five)", maxRows: 5 }),
  sectionHead("resources"),
  group("cta", [text("heading"), area("text")], { label: "Closing call to action" }),
]

export const Home = contentGlobal({ slug: "home", label: "Home page", fields: homeFields })

export const aboutFields: Field[] = [
  seo(),
  text("heading", { required: true }),
  area("intro", { required: true }),
  group("story", [text("eyebrow"), text("heading"), paras("body")]),
  group("coordinated", [
    text("eyebrow"),
    text("heading"),
    paras("body"),
    array("capabilities", [text("name", { required: true }), text("href", { required: true })]),
  ], { label: "One exterior" }),
  area("mission"),
  area("areas", { label: "Where we work" }),
  group("team", [
    text("eyebrow"),
    text("heading"),
    area("intro"),
    array("members", [
      text("name", { required: true }),
      text("role", { required: true, admin: { description: "Never 'owner' unless that's confirmed." } }),
      area("bio", { admin: { description: "Two or three sentences in their own words." } }),
      image("photo"),
    ]),
  ]),
  group("credentials", [text("eyebrow"), text("heading")]),
  group("cta", [area("text")], { label: "Closing call to action" }),
]

export const About = contentGlobal({ slug: "about", label: "About page", fields: aboutFields })

export const contactFields: Field[] = [
  seo(),
  text("heading", { required: true }),
  area("intro", { required: true }),
  group("form", [text("heading"), area("text")]),
  area("serviceArea"),
  group("thanks", [text("heading"), area("text")], { label: "Thank-you page" }),
  group("confirmationEmail", [
    text("subject"),
    text("heading"),
    area("text"),
    text("summaryLabel"),
    text("urgent"),
    text("signoff"),
  ], { label: "Confirmation email to the customer" }),
  points("next", { label: "What happens next" }),
  faqs(),
]

export const Contact = contentGlobal({ slug: "contact", label: "Contact page", fields: contactFields })

export const insightsFields: Field[] = [
  seo(),
  text("heading", { required: true }),
  area("intro"),
  list("categories", { admin: { description: "Topic order. A topic shows once it has a guide." } }),
  titleText("cta", { label: "Guides index call to action" }),
  titleText("articleCta", { label: "Call to action after each guide" }),
]

export const Insights = contentGlobal({ slug: "insights", label: "Guides index", fields: insightsFields })

export const serviceAreasFields: Field[] = [
  seo(),
  group("hero", [text("eyebrow"), text("heading"), area("intro")]),
  group("cities", [text("eyebrow"), text("heading"), area("lead"), area("note")]),
  group("services", [
    text("eyebrow"),
    text("heading"),
    array("items", [text("name", { required: true }), text("href", { required: true }), area("text")]),
  ]),
  group("climate", [text("eyebrow"), text("heading"), area("lead"), points("items")]),
  group("permits", [text("heading"), area("text")]),
  faqs(),
  titleText("cta"),
]

export const ServiceAreas = contentGlobal({
  slug: "service-areas",
  label: "Service areas page",
  fields: serviceAreasFields,
})

export const coverageFields: Field[] = [
  text("heading"),
  list("residential"),
  list("commercial"),
]

export const Coverage = contentGlobal({
  slug: "coverage",
  label: "Property types (town pages)",
  fields: coverageFields,
})

export const globals = [SiteSettings, PhotoLibrary, Home, About, Contact, Insights, ServiceAreas, Coverage]
