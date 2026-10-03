"use client"

import { useEffect } from "react"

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
