import "server-only"

import { site } from "@/lib/content/site"
import type { Lead } from "./validate"

/**
 * Creates the lead in Roofr (brief 7.3). The endpoint and payload are
 * confirmed in week 1; if the client's plan has no API access, swap this for
 * the Google Sheet > Zapier > Roofr route.
 */
async function createRoofrLead(lead: Lead) {
  const url = process.env.ROOFR_API_URL
  const key = process.env.ROOFR_API_KEY
  if (!url || !key) throw new Error("Roofr is not configured")
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: lead.name,
      phone: lead.phone,
      email: lead.email || undefined,
      address: lead.address,
      service: lead.service,
      notes: [
        lead.contactBy ? `Prefers: ${lead.contactBy}` : "",
        lead.message,
      ]
        .filter(Boolean)
        .join("\n"),
      source: "alderlineexteriors.com",
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Roofr responded ${res.status}`)
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/** Lead alert through Resend's HTTP API (brief 7.2) */
async function sendAlert(lead: Lead, roofrError: string | null) {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error("Resend is not configured")
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "(none)"],
    ["Prefers", lead.contactBy || "(no preference)"],
    ["Address", lead.address],
    ["Service", lead.service],
    ["Message", lead.message || "(none)"],
    ["Landing page", lead.landingPage],
    [
      "UTM",
      [lead.utmSource, lead.utmMedium, lead.utmCampaign]
        .filter(Boolean)
        .join(" / ") || "(none)",
    ],
    ["Referrer", lead.referrer || "(direct)"],
  ]
  const html = `
    ${roofrError ? `<p style="color:#b42318"><strong>Roofr did not receive this lead (${escape(roofrError)}). Add it manually.</strong></p>` : ""}
    <table cellpadding="6">${rows
      .map(
        ([k, v]) => `<tr><th align="left">${k}</th><td>${escape(v)}</td></tr>`
      )
      .join("")}</table>`
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.RESEND_FROM ??
        `Alderline Website <leads@${new URL(site.url).hostname}>`,
      to: [process.env.LEAD_ALERT_TO ?? site.email],
      ...(lead.email ? { reply_to: lead.email } : {}),
      subject: `${roofrError ? "[Roofr failed] " : ""}New estimate request: ${lead.service}, ${lead.name}`,
      html,
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Resend responded ${res.status}`)
}

/**
 * Roofr first, then the alert either way. A lead is only lost if both fail,
 * and then it is still written to the server log.
 */
export async function deliverLead(lead: Lead) {
  // Local development before any accounts exist: log instead of sending
  if (
    process.env.NODE_ENV !== "production" &&
    !process.env.ROOFR_API_KEY &&
    !process.env.RESEND_API_KEY
  ) {
    console.info("[lead] Dev mode, not sent:", JSON.stringify(lead))
    return { ok: true as const }
  }
  let roofrError: string | null = null
  try {
    await createRoofrLead(lead)
  } catch (err) {
    roofrError = err instanceof Error ? err.message : String(err)
    console.error("[lead] Roofr failed:", roofrError)
  }
  try {
    await sendAlert(lead, roofrError)
  } catch (err) {
    console.error("[lead] Alert failed:", err, "\nLEAD:", JSON.stringify(lead))
    if (roofrError) return { ok: false as const }
  }
  return { ok: true as const }
}
