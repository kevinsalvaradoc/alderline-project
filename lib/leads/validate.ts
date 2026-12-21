/** The services a visitor can choose (brief v2, Dec 2026) */
export const SERVICE_OPTIONS = [
  "Roofing",
  "Siding",
  "Gutters",
  "Interior Restoration",
  "Not Sure",
] as const

/**
 * Every value a stored lead may hold: the current options plus earlier ones,
 * so older leads stay valid. Used by the CMS select fields.
 */
export const STORED_SERVICE_OPTIONS = [
  ...SERVICE_OPTIONS,
  "Storm Damage & Restoration",
  "Other / Not Sure",
] as const

/** Shown only when Roofing is selected */
export const ROOF_OPTIONS = [
  "Roof Replacement",
  "Roof Repair",
  "Flat Roofing",
  "Not Sure",
] as const

export const PROPERTY_OPTIONS = ["Residential", "Commercial"] as const

export const CONTACT_OPTIONS = ["Phone call", "Text message", "Email"] as const

/** Maps the ?service= id used by page CTAs to a form option */
export const SERVICE_BY_ID: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  roofing: "Roofing",
  siding: "Siding",
  gutters: "Gutters",
  "interior-restoration": "Interior Restoration",
  // Storm content is a resource now; those visitors usually need roofing
  "storm-damage-restoration": "Roofing",
}

export type Lead = {
  name: string
  phone: string
  email: string
  /** 5-digit ZIP (brief v2). Required. */
  zip: string
  /** Older leads only; the v2 form does not ask for it */
  address: string
  propertyType: (typeof PROPERTY_OPTIONS)[number] | ""
  services: (typeof SERVICE_OPTIONS)[number][]
  roofType: (typeof ROOF_OPTIONS)[number] | ""
  message: string
  contactBy: (typeof CONTACT_OPTIONS)[number] | ""
  /** ISO timestamp, set on the server */
  submittedAt: string
  landingPage: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  utmTerm: string
  utmContent: string
  referrer: string
  /** Google Ads click IDs, for offline conversion import */
  gclid: string
  gbraid: string
  wbraid: string
}

export type FieldErrors = Partial<
  Record<
    "name" | "phone" | "email" | "zip" | "address" | "services" | "message",
    string
  >
>

const str = (v: unknown, max = 500) =>
  typeof v === "string" ? Array.from(v.trim()).slice(0, max).join("") : ""

const list = (v: unknown) =>
  (Array.isArray(v) ? v : v === undefined || v === "" ? [] : [v]).map((x) =>
    str(x, 60)
  )

export function parseLead(
  input: Record<string, unknown>
): { ok: true; lead: Lead } | { ok: false; errors: FieldErrors } {
  const services = list(input.services).filter((s) =>
    (SERVICE_OPTIONS as readonly string[]).includes(s)
  ) as Lead["services"]
  const roofType = str(input.roofType, 40)
  const propertyType = str(input.propertyType, 20)
  const contactBy = str(input.contactBy, 20)
  const lead: Lead = {
    name: str(input.name, 120),
    phone: str(input.phone, 40),
    email: str(input.email, 160),
    zip: str(input.zip, 10).replace(/\D/g, ""),
    address: str(input.address, 200),
    propertyType: (PROPERTY_OPTIONS as readonly string[]).includes(propertyType)
      ? (propertyType as Lead["propertyType"])
      : "",
    services,
    roofType:
      services.includes("Roofing") &&
      (ROOF_OPTIONS as readonly string[]).includes(roofType)
        ? (roofType as Lead["roofType"])
        : "",
    message: str(input.message, 2000),
    contactBy: (CONTACT_OPTIONS as readonly string[]).includes(contactBy)
      ? (contactBy as Lead["contactBy"])
      : "",
    submittedAt: new Date().toISOString(),
    landingPage: str(input.landingPage, 300),
    utmSource: str(input.utmSource, 100),
    utmMedium: str(input.utmMedium, 100),
    utmCampaign: str(input.utmCampaign, 100),
    utmTerm: str(input.utmTerm, 100),
    utmContent: str(input.utmContent, 100),
    referrer: str(input.referrer, 300),
    gclid: str(input.gclid, 200),
    gbraid: str(input.gbraid, 200),
    wbraid: str(input.wbraid, 200),
  }
  const errors: FieldErrors = {}
  if (lead.name.length < 2) errors.name = "Enter your full name."
  // US numbers: 10 digits, or 11 starting with the country code 1; area code
  // and exchange can't start with 0 or 1 (rules out 0000000000, 1234567890)
  const digits = lead.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits))
    errors.phone = "Enter a 10-digit phone number, including the area code."
  // Email is optional; validate it only when entered (brief v2)
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))
    errors.email = "Enter a valid email address, or leave it blank."
  // Any 5-digit ZIP is accepted; areas outside the listed cities are reviewed, not rejected
  if (!/^\d{5}$/.test(lead.zip)) errors.zip = "Enter a 5-digit ZIP code."
  if (lead.services.length === 0) errors.services = "Choose a service, or Not Sure."
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead }
}
