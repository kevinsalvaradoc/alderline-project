"use client"

import { useEffect } from "react"

import { track } from "@/lib/analytics"

const KEY = "alderline:attribution"

export type Attribution = {
  landingPage: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  referrer: string
}

/** Records the first page of the visit, UTM tags and referrer (brief 7.2) */
export function AttributionCapture() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return
      const q = new URLSearchParams(window.location.search)
      const data: Attribution = {
        landingPage: window.location.pathname + window.location.search,
        utmSource: q.get("utm_source") ?? "",
        utmMedium: q.get("utm_medium") ?? "",
        utmCampaign: q.get("utm_campaign") ?? "",
        referrer: document.referrer,
      }
      sessionStorage.setItem(KEY, JSON.stringify(data))
    } catch {
      // Storage blocked: the form falls back to the current page
    }
  }, [])

  // Every phone and email link counts as a conversion, including plain links
  // in copy. CallLink tracks its own clicks and marks itself data-tracked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a")
      if (!a || a.dataset.tracked) return
      const href = a.getAttribute("href") ?? ""
      const position = a.closest("footer")
        ? "footer"
        : a.closest("header")
          ? "header"
          : "inline"
      if (href.startsWith("tel:")) track("call_click", { position })
      else if (href.startsWith("mailto:")) track("email_click", { position })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
  return null
}

export function readAttribution(): Attribution {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Attribution
  } catch {}
  return {
    landingPage: window.location.pathname,
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    referrer: document.referrer,
  }
}
