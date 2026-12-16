import type { CollectionConfig, Field } from "payload"

import { ROOF_OPTIONS, STORED_SERVICE_OPTIONS } from "@/lib/leads/validate"
import { adminOnly, anyone, nobody, signedIn } from "../access"
import {
  area,
  array,
  bool,
  COPY_HELP,
  faqs,
  group,
  image,
  images,
  list,
  num,
  paras,
  points,
  select,
  seo,
  text,
  titleText,
} from "../fields"
import { PUBLISH_NOTE, publishOnChange, publishOnDelete } from "../hooks/publish"

/*
 * Website content collections. Each mirrors a type in lib/content/types.ts
 * key for key (see payload/transform.ts). Content is public, so anyone may
 * read it; only signed-in staff edit it.
 */

const SERVICE_IDS = [
  { label: "Roofing", value: "roofing" },
  { label: "Siding", value: "siding" },
  { label: "Gutters", value: "gutters" },
  { label: "Storm Damage & Restoration", value: "storm-damage-restoration" },
  { label: "Interior Restoration", value: "interior-restoration" },
]

function contentCollection(
  config: Omit<CollectionConfig, "access" | "hooks"> & {
    /** Pages whose URLs are fixed in code can be edited but not added or removed */
    fixed?: boolean
  }
): CollectionConfig {
  const { fixed, ...rest } = config
  return {
    orderable: true,
    ...rest,
    admin: {
      group: "Website",
      ...rest.admin,
      description: [rest.admin?.description, PUBLISH_NOTE]
        .filter(Boolean)
        .join(" "),
    },
    access: {
      read: anyone,
      update: signedIn,
      create: fixed ? nobody : signedIn,
      delete: fixed ? nobody : adminOnly,
    },
    hooks: { afterChange: [publishOnChange], afterDelete: [publishOnDelete] },
  }
}

const slugField = (description: string, readOnly = false): Field =>
  text("slug", {
    required: true,
    unique: true,
    index: true,
    admin: { position: "sidebar", description, readOnly },
  })

/* ------------------------------------------------------------- Services */

export const serviceFields: Field[] = [
  text("path", {
    required: true,
    unique: true,
    admin: {
      position: "sidebar",
      readOnly: true,
      description: "The page address. Fixed: service pages are part of the site's structure.",
    },
  }),
  select("serviceId", SERVICE_IDS, { required: true, label: "Service", admin: { position: "sidebar" } }),
  text("name", { required: true, admin: { description: "Short name used in menus and breadcrumbs." } }),
  {
    type: "tabs",
    tabs: [
      {
        label: "Top of page",
        fields: [
          seo(),
          area("cardSummary", { admin: { description: "One line for service cards." } }),
          group("hero", [
            text("heading", { required: true }),
            area("intro", { required: true }),
            image("image", { required: true }),
          ]),
          list("stops", { admin: { description: "3 to 5 short scope tags shown in the hero." } }),
          text("stopsLabel"),
        ],
      },
      {
        label: "Sections",
        fields: [
          array(
            "sections",
            [
              text("anchor", { admin: { description: 'In-page link id, e.g. "shingle-roofing". Sections with one get a quick link at the top of the page.' } }),
              text("roofType", { admin: { description: 'Roofing only. Estimate button pre-selects this roof type: "Roof Replacement", "Roof Repair" or "Flat Roofing".' } }),
              text("heading", { required: true }),
              paras("body"),
              points("points"),
              image("image"),
            ],
            { admin: { description: COPY_HELP } }
          ),
          group("materials", [text("eyebrow"), text("heading"), area("intro"), points("items")], {
            label: "Options & materials",
          }),
          points("benefits"),
          group("options", [
            text("eyebrow"),
            text("heading"),
            area("intro"),
            array("items", [text("title", { required: true }), area("text"), image("image"), list("points")]),
            area("note"),
          ], { label: "Side-by-side options" }),
          group("applications", [list("residential"), list("commercial"), area("note"), list("labels")], {
            label: "Residential & commercial uses",
          }),
          points("difference", { label: "What we do differently" }),
        ],
      },
      {
        label: "Sales blocks",
        description:
          "The roof replacement sales sections. Only write what Alderline actually does; an empty block is hidden.",
        fields: [
          group("sales", [
            group("proof", [
              text("eyebrow"),
              text("heading"),
              area("lead"),
              text("projectSlug", { admin: { description: "Slug of a project with a before/after pair." } }),
            ], { label: "Real project result" }),
            group("deliverables", [text("eyebrow"), text("heading"), area("lead"), points("items")], {
              label: "What you receive",
            }),
            group("protection", [text("heading"), paras("body"), list("items", {
              admin: { description: "Specific protection measures, only as Alderline does them." },
            })], { label: "Property protection" }),
            group("unexpected", [text("heading"), paras("body"), area("policy", {
              admin: { description: "How surprises such as rotten decking are priced and approved." },
            })], { label: "Unexpected repairs" }),
          ], { label: false }),
        ],
      },
      {
        label: "Process & FAQs",
        fields: [
          group("processHeading", [text("title"), area("lead")]),
          points("process"),
          text("faqTitle"),
          faqs(),
          titleText("cta", { label: "Closing call to action" }),
        ],
      },
      {
        label: "Storm page",
        description: "Storm Damage & Restoration only.",
        fields: [
          group("storm", [
            group("damageTypes", [text("heading"), area("lead"), points("items")]),
            group("assessment", [text("heading"), area("body"), points("items"), area("note")]),
            group("documentation", [
              text("heading"),
              area("body"),
              points("items"),
              group("decisions", [text("title"), area("text")]),
            ]),
            group("afterStorm", [text("heading"), points("steps")]),
            group("repairOrReplace", [text("heading"), area("body")]),
          ], { label: false }),
        ],
      },
    ],
  },
]

export const Services = contentCollection({
  slug: "services",
  labels: { singular: "Service page", plural: "Service pages" },
  fixed: true,
  admin: { useAsTitle: "name", defaultColumns: ["name", "path", "updatedAt"] },
  fields: serviceFields,
})

/* ---------------------------------------------------------------- Towns */

export const townFields: Field[] = [
  slugField("Page address, e.g. glenview-il. Lowercase, hyphens only."),
  text("name", { required: true }),
  {
    type: "tabs",
    tabs: [
      {
        label: "Top of page",
        fields: [
          seo(),
          image("image", { required: true }),
          text("heading", { required: true }),
          paras("intro"),
          list("neighborhoods", { admin: { description: "Chicago only." } }),
        ],
      },
      {
        label: "Local notes",
        description: "Every local rule must be checked with the municipality first.",
        fields: [
          group("housing", [text("heading"), paras("body"), points("issues")]),
          group("weather", [text("heading"), paras("body")]),
          group("permits", [text("heading"), paras("body")]),
          group("serviceNotes", [
            area("roofing"),
            area("siding"),
            area("gutters"),
            area("stormDamageRestoration", {
              label: "Storm damage & restoration",
              custom: { dataKey: "storm-damage-restoration" },
            }),
          ], { label: "One sentence per service" }),
        ],
      },
      {
        label: "FAQs & links",
        fields: [
          faqs(),
          list("nearby", { admin: { description: "Slugs of nearby town pages." } }),
        ],
      },
    ],
  },
]

export const Towns = contentCollection({
  slug: "towns",
  labels: { singular: "Town page", plural: "Town pages" },
  admin: { useAsTitle: "name", defaultColumns: ["name", "slug", "updatedAt"] },
  fields: townFields,
})

/* ------------------------------------------------------------- Projects */

export const projectFields: Field[] = [
  slugField("Page address, e.g. roof-replacement-park-ridge-ranch."),
  text("title", { required: true }),
  select("service", SERVICE_IDS, { required: true, admin: { position: "sidebar" } }),
  text("town", { admin: { position: "sidebar", description: "Town page slug. Only when confirmed." } }),
  text("completed", { admin: { position: "sidebar", description: "Month and year, e.g. June 2026. Only when confirmed." } }),
  text("duration", { admin: { position: "sidebar", description: "Time on site, e.g. 2 days. Only when confirmed." } }),
  select("propertyType", ["Residential", "Commercial"], { admin: { position: "sidebar" } }),
  bool("featured", { admin: { position: "sidebar", description: "Show on the home page." } }),
  area("summary", { required: true }),
  area("condition", { label: "Original condition", admin: { description: "The verified issue or the customer's objective (brief v2). Leave empty if not documented." } }),
  paras("description"),
  image("cover", { required: true }),
  list("scope", { admin: { description: "What was done, e.g. Full tear-off." } }),
  list("materials"),
  points("challenges", { admin: { description: "What made the job difficult and how it was handled." } }),
  area("result", { admin: { description: "The documented outcome (brief v2). Leave empty if not documented." } }),
  array("beforeAfter", [
    image("before", { required: true }),
    image("after", { required: true }),
    text("caption"),
    list("labels", { admin: { description: 'Badges, default "Before" and "After".' } }),
  ], { labels: { singular: "Before/after pair", plural: "Before/after pairs" } }),
  images("gallery"),
]

export const Projects = contentCollection({
  slug: "projects",
  labels: { singular: "Project", plural: "Projects" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "service", "featured", "updatedAt"],
    description: "Real Alderline jobs only. Never use stock photos here.",
  },
  fields: projectFields,
})

/* -------------------------------------------------------------- Reviews */

export const reviewFields: Field[] = [
  text("name", { required: true, admin: { description: "As the customer signs it, e.g. Maria G." } }),
  num("rating", { required: true, min: 1, max: 5 }),
  area("text", { required: true, admin: { description: "Word for word. Never edit, combine or invent a review." } }),
  text("date", { required: true, admin: { description: "YYYY-MM-DD" } }),
  select("source", ["Google", "Direct"]),
  text("url", { admin: { description: "Link to the original review, when there is one." } }),
  select("service", SERVICE_IDS),
  text("town", { admin: { description: "Town page slug, only if known." } }),
  bool("published", { defaultValue: false, admin: { position: "sidebar" } }),
]

export const Reviews = contentCollection({
  slug: "reviews",
  labels: { singular: "Review", plural: "Reviews" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "rating", "published", "date"],
    description: "Real, verified reviews only. Publishing the first one turns on the reviews sections.",
  },
  fields: reviewFields,
})

/* ------------------------------------------------------------- Articles */

const TOPICS = ["Roofing", "Flat Roofing", "Siding", "Gutters", "Storm Damage", "Exterior Maintenance"]

export const articleFields: Field[] = [
  slugField("Page address, e.g. how-long-does-a-roof-last."),
  text("title", { required: true }),
  select("topic", TOPICS, { required: true, admin: { position: "sidebar" } }),
  text("published", { required: true, admin: { position: "sidebar", description: "YYYY-MM-DD" } }),
  text("updated", { admin: { position: "sidebar", description: "YYYY-MM-DD" } }),
  num("readingMinutes", { required: true, admin: { position: "sidebar" } }),
  seo(),
  area("excerpt", { required: true }),
  image("image", { required: true }),
  {
    name: "body",
    type: "blocks",
    required: true,
    admin: { description: COPY_HELP },
    blocks: [
      { slug: "p", labels: { singular: "Paragraph", plural: "Paragraphs" }, fields: [area("text", { required: true })] },
      { slug: "h2", labels: { singular: "Heading", plural: "Headings" }, fields: [text("text", { required: true })] },
      { slug: "h3", labels: { singular: "Subheading", plural: "Subheadings" }, fields: [text("text", { required: true })] },
      { slug: "list", labels: { singular: "List", plural: "Lists" }, fields: [list("items", { required: true })] },
      { slug: "callout", labels: { singular: "Callout", plural: "Callouts" }, fields: [area("text", { required: true })] },
    ],
  } as Field,
  array("related", [text("name", { required: true }), text("href", { required: true })], {
    labels: { singular: "Related link", plural: "Related links" },
  }),
]

export const Articles = contentCollection({
  slug: "articles",
  labels: { singular: "Guide", plural: "Guides" },
  admin: { useAsTitle: "title", defaultColumns: ["title", "topic", "published"] },
  fields: articleFields,
})

/* -------------------------------------------------------- Landing pages */

export const landingFields: Field[] = [
  slugField("Address after /estimate/, e.g. roofing. Use this URL in ads."),
  seo(),
  text("servicePath", {
    required: true,
    admin: {
      description: "Service page this ad sells, e.g. roofing/roof-replacement. Its proof, process and FAQs are reused.",
    },
  }),
  group("formPreset", [
    select("service", STORED_SERVICE_OPTIONS, { required: true }),
    select("roofType", ROOF_OPTIONS),
  ], { label: "Form service (fixed)" }),
  group("hero", [
    text("eyebrow"),
    list("lines", { required: true, admin: { description: "Each entry is one line of the headline." } }),
    area("intro", { required: true }),
    image("image", { required: true }),
    list("points", { admin: { description: "Short confirmed facts shown with ticks." } }),
  ]),
  group("form", [text("heading", { required: true }), area("text")]),
  num("faqCount", { defaultValue: 5, admin: { description: "How many of the service page's FAQs to show." } }),
  group("closing", [text("heading", { required: true }), area("text")]),
]

export const LandingPages = contentCollection({
  slug: "landing-pages",
  labels: { singular: "Ads landing page", plural: "Ads landing pages" },
  admin: {
    group: "Advertising",
    useAsTitle: "slug",
    description: "Ad landing pages at /estimate/…. Never indexed by Google and not linked from the site.",
  },
  fields: landingFields,
})
