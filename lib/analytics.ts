/**
 * GA4 events (brief 7.4): call_click, form_start, form_submit,
 * estimator_open, estimator_complete, cta_click. Each carries the page and
 * button position. Mark form_submit and call_click as key events (conversions)
 * in GA4.
 *
 * Google Ads: when NEXT_PUBLIC_GADS_ID (AW-…) and a conversion label are set,
 * form submissions and call clicks also fire Ads conversions. Without them the
 * GA4 key events can be imported into Ads instead.
 */
type EventName =
  | "call_click"
  | "email_click"
  | "form_start"
  | "form_submit"
  | "generate_lead"
  | "estimator_open"
  | "estimator_complete"
  | "cta_click"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    fbq?: (...args: unknown[]) => void
  }
}

const ADS_ID = process.env.NEXT_PUBLIC_GADS_ID
const ADS_LABELS = {
  lead: process.env.NEXT_PUBLIC_GADS_LEAD_LABEL,
  call: process.env.NEXT_PUBLIC_GADS_CALL_LABEL,
} as const

export function track(
  event: EventName,
  params: { position: string; label?: string } & Record<string, unknown>
) {
  if (typeof window === "undefined") return
  const payload = { page_path: window.location.pathname, ...params }
  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload)
  } else {
    window.dataLayer?.push({ event, ...payload })
  }
  if (event === "call_click") adsConversion("call")
}

/**
 * Enhanced conversions: gtag hashes these (SHA-256) before sending. Only set
 * right before a lead conversion, with what the visitor typed into the form.
 */
export function setUserData(data: { email?: string; phone?: string }) {
  // Brief v2: no contact details in analytics. Only for Google Ads enhanced
  // conversions, and only once an Ads ID is configured (owner's decision).
  if (!ADS_ID) return
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  const digits = data.phone?.replace(/\D/g, "") ?? ""
  const e164 = digits.length === 10 ? `+1${digits}` : digits ? `+${digits}` : ""
  window.gtag("set", "user_data", {
    ...(data.email ? { email: data.email.trim().toLowerCase() } : {}),
    ...(e164 ? { phone_number: e164 } : {}),
  })
}

/** Fires a Google Ads conversion. `transactionId` stops a lead counting twice. */
export function adsConversion(
  kind: keyof typeof ADS_LABELS,
  transactionId?: string
) {
  const label = ADS_LABELS[kind]
  if (typeof window === "undefined" || !ADS_ID || !label) return
  if (typeof window.gtag !== "function") return
  window.gtag("event", "conversion", {
    send_to: `${ADS_ID}/${label}`,
    ...(transactionId ? { transaction_id: transactionId } : {}),
  })
}

/**
 * Meta Pixel (brief v2): PageView on page views and Lead once per accepted
 * inquiry, never on an error, a click or a refresh. No form data is sent:
 * automatic form collection and advanced matching stay off
 * (components/site/meta-pixel.tsx). The event ID lets Meta drop duplicates.
 */
export function metaLead(eventId?: string) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return
  window.fbq("track", "Lead", {}, eventId ? { eventID: eventId } : undefined)
}
