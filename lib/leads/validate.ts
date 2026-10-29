export const SERVICE_OPTIONS = [
  "Roofing",
  "Siding",
  "Gutters",
  "Storm Damage & Restoration",
] as const

/** Maps the ?service= id used by page CTAs to a form option */
export const SERVICE_BY_ID: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  roofing: "Roofing",
  siding: "Siding",
  gutters: "Gutters",
  "storm-damage-restoration": "Storm Damage & Restoration",
}

export const CONTACT_OPTIONS = ["Call", "Text", "Email"] as const

export type Lead = {
  name: string
  phone: string
  email: string
  contactBy: (typeof CONTACT_OPTIONS)[number] | ""
  address: string
  service: (typeof SERVICE_OPTIONS)[number]
  message: string
  landingPage: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  referrer: string
}

export type FieldErrors = Partial<
  Record<"name" | "phone" | "email" | "address" | "service" | "message", string>
>

const str = (v: unknown, max = 500) =>
  typeof v === "string" ? v.trim().slice(0, max) : ""

export function parseLead(
  input: Record<string, unknown>
): { ok: true; lead: Lead } | { ok: false; errors: FieldErrors } {
  const lead = {
    name: str(input.name, 120),
    phone: str(input.phone, 40),
    email: str(input.email, 160),
    contactBy: str(input.contactBy, 10) as Lead["contactBy"],
    address: str(input.address, 200),
    service: str(input.service, 60) as Lead["service"],
    message: str(input.message, 2000),
    landingPage: str(input.landingPage, 300),
    utmSource: str(input.utmSource, 100),
    utmMedium: str(input.utmMedium, 100),
    utmCampaign: str(input.utmCampaign, 100),
    referrer: str(input.referrer, 300),
  }
  const errors: FieldErrors = {}
  if (lead.name.length < 2) errors.name = "Enter your name."
  const digits = lead.phone.replace(/\D/g, "")
  if (digits.length < 10 || digits.length > 11)
    errors.phone = "Enter a 10-digit phone number, including the area code."
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))
    errors.email = "Check the email address, or leave it blank."
  if (lead.contactBy && !CONTACT_OPTIONS.includes(lead.contactBy))
    lead.contactBy = ""
  if (lead.contactBy === "Email" && !lead.email)
    errors.email = "Add an email address so we can reply by email."
  if (lead.address.length < 5)
    errors.address = "Enter the street address of the property."
  if (!SERVICE_OPTIONS.includes(lead.service))
    errors.service = "Choose the service you need."
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead }
}
