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
  // Brief v2 (Dec 2026), confirmed by the owners
  hours: "Mon to Fri, 8 AM to 4 PM CT. Limited weekend appointments." as string | null,
  /** Required on every page by 225 ILCS 335/5. Pending; the site does not go live without it. */
  licenseNumber: null as string | null,
  /** Name the license is issued to, exactly as on the license. Shown with the number. */
  licenseeName: null as string | null,
  serviceAreaText: "Chicago and the surrounding north, northwest and near-west suburbs.",
  baseLocation: "Northwest side, Chicago",
  /** Pending (brief 13). The warranty block shows once this is set. */
  warrantyText: null as string | null,
  mission:
    "An exterior company property owners can rely on: straight answers, honest recommendations and work done right, from the first inspection to the final walkthrough.",
  social: [
    { label: "Google", href: "https://maps.app.goo.gl/qVuxHhPoqB4mgv1Q6" },
    { label: "Facebook", href: "https://www.facebook.com/AlderlineExteriors/" },
    { label: "Instagram", href: "https://www.instagram.com/alderlineexteriors" },
  ] as { label: string; href: string }[],
  /** Google Business Profile reviews page. Shows "Read Google Reviews" once set. */
  googleReviewUrl: "https://maps.app.goo.gl/qVuxHhPoqB4mgv1Q6" as string | null,
  /** Google's "write a review" link for the profile. Shows "Leave a Review" once set. */
  googleWriteReviewUrl: null as string | null,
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
      // Brief v3 trust strip. Licensing and insurance go in the footer and
      // About page only, once verified.
      { icon: "craft", label: "Experienced Installation Crews" },
      { icon: "shield", label: "Written Workmanship Warranty" },
      { icon: "pin", label: "Locally Owned & Operated" },
    ] as { icon: TrustIcon; label: string }[],
  /** How every project runs, from first call to final walkthrough (brief 5) */
  projectProcess: [
    // Kevin, 20 Dec 2026: homepage "How It Works"
    { title: "Request an Estimate", text: "Tell us about your project and schedule a property assessment." },
    { title: "Review Your Options", text: "Receive clear recommendations, a written estimate and answers to your questions." },
    { title: "Enjoy the Results", text: "Our team completes the agreed work and reviews the finished project with you." },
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
        "Shingle and flat roof repair and replacement for homes and businesses, including torch-down, TPO, EPDM and PVC.",
    },
    {
      id: "siding",
      name: "Siding",
      href: "/siding",
      summary:
        "Siding repair and replacement in vinyl, fiber cement, engineered wood and aluminum, plus soffit, fascia and trim.",
    },
    {
      id: "gutters",
      name: "Gutters",
      href: "/gutters",
      summary:
        "5-inch and 6-inch seamless gutters, downspouts, gutter repairs and gutter guards.",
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
  // Brief v3: licensing and insurance appear in the footer and About page, not here
  return data.trustPoints
}

/**
 * Roofing license line in the brief v3 format, or null until the official
 * license number is entered in Site settings (no placeholder is ever shown).
 */
export function licenseLine(): string | null {
  const number = data.licenseNumber?.trim()
  const name = data.licenseeName?.trim()
  if (!number) return null
  return `Illinois roofing contractor${name ? `: ${name}` : ""} | License No. ${number}`
}

/**
 * Roofing offers switch (Kevin, 20 Dec 2026: "keep regulated roofing offers
 * and solicitations unpublished" until the Illinois roofing license is
 * issued). Off while the license number is empty: the roofing page stays up
 * as information, its buttons read "Ask About Roofing" without pre-selecting
 * roofing, and the /estimate/roofing ad page redirects to /roofing. Entering
 * the number in Site settings switches all of it on at the next rebuild.
 */
export function roofingOffersLive(): boolean {
  return Boolean(data.licenseNumber?.trim())
}

/** The service an estimate button may pre-select: never roofing while roofing offers are off */
export function offerService<T extends ServiceId | undefined>(service: T): T | undefined {
  return service === "roofing" && !roofingOffersLive() ? undefined : service
}

export const projectProcess = data.projectProcess
export const values = data.values
export const coreServices = data.coreServices
