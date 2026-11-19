import type { Point, ServiceId } from "./types"
import cms from "./cms/site.json"

type TrustIcon = "craft" | "talk" | "doc" | "shield" | "pin" | "building"

/**
 * siteSettings singleton (brief section 6), edited in Payload (/admin >
 * Site settings). These are the defaults the CMS was seeded from; the build
 * uses the CMS snapshot in ./cms/site.json when there is one. `null` means
 * the client has not supplied it yet.
 */
export const siteDefaults = {
  name: "Alderline Exteriors",
  legalName: "Alderline Exteriors LLC",
  /** href and E.164 are derived from the display form below */
  phone: { display: "(773) 453-4770" },
  email: "support@alderlineexteriors.com",
  address: {
    street: "2842 N Milwaukee Ave",
    city: "Chicago",
    region: "IL",
    postalCode: "60618",
    /** Pending client confirmation (brief 12.1). Until true, the site is a service-area business. */
    public: false,
  },
  /** Pending (brief 13) */
  hours: null as string | null,
  /** Required on every page by 225 ILCS 335/5. Pending; the site does not go live without it. */
  licenseNumber: null as string | null,
  /** Name the license is issued to, exactly as on the license. Shown with the number. */
  licenseeName: null as string | null,
  serviceAreaText:
    "Chicago's north and northwest side and the nearby suburbs, including Park Ridge, Des Plaines, Skokie and Norridge.",
  baseLocation: "Northwest side, Chicago",
  /** Pending (brief 13). The warranty block shows once this is set. */
  warrantyText: null as string | null,
  mission:
    "An exterior company property owners can rely on: straight answers, honest recommendations and work done right, from the first inspection to the final walkthrough.",
  social: [] as { label: string; href: string }[],
  /** Google Business Profile review link. Shows "Leave us a review" once set. */
  googleReviewUrl: null as string | null,
  /**
   * Verified credentials. Each line renders only once it is filled in and
   * checked against the source document. Never fill these with guesses.
   */
  credentials: {
    insured: false,
    insuranceText: null as string | null,
    certifications: [] as string[],
    manufacturers: [] as string[],
  },
  features: {
    /** Roofr Instant Estimator. Off until the final phase before launch. */
    instantEstimator: false,
  },

  /**
   * Short trust statements under the home hero. True today; add "Licensed &
   * Insured" only once the license number and insurance are confirmed.
   */
  trustPoints: [
      { icon: "doc", label: "Written estimates" },
      { icon: "craft", label: "Shingle & flat roofing" },
      { icon: "building", label: "Residential & commercial" },
      { icon: "pin", label: "Chicago & surrounding suburbs" },
    ] as { icon: TrustIcon; label: string }[],
  /** How every project runs, from first call to final walkthrough (brief 5) */
  projectProcess: [
    {
      title: "Initial Consultation",
      text: "We discuss the property, what you are seeing, and the work you are considering.",
    },
    {
      title: "Inspection & Assessment",
      text: "We evaluate accessible roofing, siding and gutter conditions and photograph what we find.",
    },
    {
      title: "Written Estimate",
      text: "Clear findings and a written estimate outlining the recommended scope of work.",
    },
    {
      title: "Planning & Installation",
      text: "Materials and scheduling are coordinated, and the approved work is completed with care.",
    },
    {
      title: "Cleanup & Quality Review",
      text: "We clean the work area and check the completed work against the approved scope.",
    },
    {
      title: "Final Walkthrough",
      text: "We walk the finished work with you and answer any remaining questions.",
    },
  ] as Point[],
  /** The client's brand values (brief 12.5), shown as The Alderline Standard */
  values: [
    {
      title: "Quick, straight answers",
      text: "You know what is happening on your project, and you hear back when you ask.",
    },
    {
      title: "Honest recommendations",
      text: "What the property needs, not what costs the most. If a repair will do, we say so.",
    },
    {
      title: "Estimates and documentation",
      text: "Clear findings, photos and a written estimate you can read line by line.",
    },
    {
      title: "Built right underneath",
      text: "Flashing, edges and transitions are built to the same standard as the parts everyone sees.",
    },
    {
      title: "Clean job sites",
      text: "Materials staged neatly and debris cleared, so the property is left the way we found it.",
    },
    {
      title: "Follow-up throughout",
      text: "We check in during the project and after it is done.",
    },
  ] as Point[],
  coreServices: [
    {
      id: "roofing",
      name: "Roofing",
      href: "/roofing",
      summary:
        "Residential and commercial roof installation, replacement, and repair, including asphalt shingles, TPO, EPDM, torch-down modified bitumen, and roof coatings.",
    },
    {
      id: "siding",
      name: "Siding",
      href: "/siding",
      summary:
        "Siding installation, replacement and repair in vinyl, fiber cement, wood, metal, and stone and brick veneer.",
    },
    {
      id: "gutters",
      name: "Gutters",
      href: "/gutters",
      summary:
        "Seamless gutters, downspouts, and drainage solutions designed to manage water and help protect your property's exterior.",
    },
    {
      id: "storm-damage-restoration",
      name: "Storm Damage & Restoration",
      href: "/storm-damage-restoration",
      summary:
        "Exterior inspections, damage assessments, and restoration services following wind, hail, and severe weather.",
    },
  ] as { id: ServiceId; name: string; href: string; summary: string }[],
}

type SiteData = typeof siteDefaults
const data: SiteData = (cms as unknown as SiteData | null) ?? siteDefaults
const digits = data.phone.display.replace(/\D/g, "")
const e164 = `+${digits.length === 10 ? `1${digits}` : digits}`

export const site = {
  ...data,
  /** No trailing slash, so `${site.url}/path` never doubles it */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://alderlineexteriors.com"
  ).replace(/\/+$/, ""),
  phone: { display: data.phone.display, href: `tel:${e164}`, e164 },
  /** Roofr Instant Estimator embed URL. Set NEXT_PUBLIC_ROOFR_ESTIMATOR_URL once the client's pricing is configured. */
  roofrEstimatorUrl: process.env.NEXT_PUBLIC_ROOFR_ESTIMATOR_URL ?? null,
}

export function trustPoints() {
  return data.trustPoints
}

export const projectProcess = data.projectProcess
export const values = data.values
export const coreServices = data.coreServices
