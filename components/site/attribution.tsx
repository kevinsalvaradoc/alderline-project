"use client"

import { useEffect } from "react"

import { track } from "@/lib/analytics"

const KEY = "alderline:attribution"
/** Google Ads click IDs live longer than a session: Ads accepts them for 90 days */
const CLICK_KEY = "alderline:click"
const CLICK_TTL_MS = 90 * 24 * 60 * 60 * 1000

export type Attribution = {
  landingPage: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  utmTerm: string
  utmContent: string
  referrer: string
  gclid: string
  gbraid: string
  wbraid: string
}

type ClickIds = Pick<Attribution, "gclid" | "gbraid" | "wbraid">

const emptyClick: ClickIds = { gclid: "", gbraid: "", wbraid: "" }

function readClick(): ClickIds {
  try {
    const raw = localStorage.getItem(CLICK_KEY)
    if (!raw) return emptyClick
    const { at, ...ids } = JSON.parse(raw) as ClickIds & { at: number }
    if (Date.now() - at > CLICK_TTL_MS) {
      localStorage.removeItem(CLICK_KEY)
      return emptyClick
    }
    return { ...emptyClick, ...ids }
  } catch {
    return emptyClick
  }
}

/** Records the first page of the visit, UTM tags, referrer and ad click IDs (brief 7.2) */
export function AttributionCapture() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    // A new ad click always replaces the stored click IDs
    const click: ClickIds = {
      gclid: q.get("gclid") ?? "",
      gbraid: q.get("gbraid") ?? "",
      wbraid: q.get("wbraid") ?? "",
    }
    try {
      if (click.gclid || click.gbraid || click.wbraid) {
        localStorage.setItem(
          CLICK_KEY,
          JSON.stringify({ ...click, at: Date.now() })
        )
      }
    } catch {}
    try {
      if (sessionStorage.getItem(KEY)) return
      const data: Omit<Attribution, keyof ClickIds> = {
        landingPage: window.location.pathname + window.location.search,
        utmSource: q.get("utm_source") ?? "",
        utmMedium: q.get("utm_medium") ?? "",
        utmCampaign: q.get("utm_campaign") ?? "",
        utmTerm: q.get("utm_term") ?? "",
        utmContent: q.get("utm_content") ?? "",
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
  const click = readClick()
  try {
    const raw = sessionStorage.getItem(KEY)
    if (raw) return { utmTerm: "", utmContent: "", ...JSON.parse(raw), ...click }
  } catch {}
  return {
    landingPage: window.location.pathname,
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
    referrer: document.referrer,
    ...click,
  }
}
