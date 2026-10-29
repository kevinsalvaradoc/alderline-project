/**
 * GA4 events (brief 7.4): call_click, form_start, form_submit,
 * estimator_open, estimator_complete, cta_click. Each carries the page and
 * button position. Mark form_submit and call_click as key events (conversions)
 * in GA4.
 */
type EventName =
  | "call_click"
  | "email_click"
  | "form_start"
  | "form_submit"
  | "estimator_open"
  | "estimator_complete"
  | "cta_click"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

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
}
