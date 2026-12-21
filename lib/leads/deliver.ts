import "server-only"

import { contact } from "@/lib/content/pages"
import { site } from "@/lib/content/site"
import { recordDelivery, saveLead, storeConfigured } from "./store"
import type { Lead } from "./validate"

/** Submission time as Chicago local time, e.g. "Oct 30, 2026, 2:14 PM CDT" */
const chicagoTime = (iso: string) =>
  // dateStyle/timeStyle cannot be combined with timeZoneName, so use fields
  new Date(iso).toLocaleString("en-US", {
    timeZone: "America/Chicago",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  })

const serviceLine = (lead: Lead) =>
  [
    lead.services.join(", "),
    lead.roofType ? `(roofing: ${lead.roofType})` : "",
  ]
    .filter(Boolean)
    .join(" ")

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
      email: lead.email,
      address: lead.address || lead.zip,
      service: serviceLine(lead),
      notes: [
        lead.propertyType ? `Property: ${lead.propertyType}` : "",
        lead.contactBy ? `Prefers: ${lead.contactBy}` : "",
        `Submitted: ${chicagoTime(lead.submittedAt)}`,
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

const resendConfigured = () => Boolean(process.env.RESEND_API_KEY)

const fromAddress = () =>
  process.env.RESEND_FROM ??
  `Alderline Website <leads@${new URL(site.url).hostname}>`

async function sendEmail(message: {
  to: string[]
  subject: string
  html: string
  text?: string
  replyTo?: string
}) {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error("Resend is not configured")
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: message.to,
      subject: message.subject,
      html: message.html,
      ...(message.text ? { text: message.text } : {}),
      ...(message.replyTo ? { reply_to: message.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Resend responded ${res.status}`)
}

/** Lead alert to the business inbox (brief 7.2) */
async function sendAlert(
  lead: Lead,
  roofrError: string | null,
  leadId: string | null
) {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "(not given)"],
    ["ZIP code", lead.zip || "(not given)"] as [string, string],
    ...(lead.address ? [["Property location", lead.address] as [string, string]] : []),
    ["Property type", lead.propertyType || "(not given)"],
    ["Services", serviceLine(lead)],
    ["Prefers", lead.contactBy || "(no preference)"],
    ["Submitted", chicagoTime(lead.submittedAt)],
    ["Message", lead.message || "(none)"],
    ["Landing page", lead.landingPage],
    [
      "UTM",
      [lead.utmSource, lead.utmMedium, lead.utmCampaign, lead.utmTerm]
        .filter(Boolean)
        .join(" / ") || "(none)",
    ],
    ["Referrer", lead.referrer || "(direct)"],
    ...(lead.gclid || lead.gbraid || lead.wbraid
      ? ([["Google Ads click", lead.gclid || lead.gbraid || lead.wbraid]] as [
          string,
          string,
        ][])
      : []),
  ]
  const html = `
    ${roofrError ? `<p style="color:#b42318"><strong>Roofr did not receive this lead (${escape(roofrError)}). Add it manually.</strong></p>` : ""}
    <table cellpadding="6">${rows
      .map(
        ([k, v]) => `<tr><th align="left">${k}</th><td>${escape(v)}</td></tr>`
      )
      .join("")}</table>`
  const adminLink = leadId
    ? `<p><a href="${site.url}/admin/collections/leads/${escape(leadId)}">Open this lead in the admin</a></p>`
    : `<p style="color:#b42318"><strong>This lead was not saved to the lead list. Keep this email.</strong></p>`
  await sendEmail({
    to: [process.env.LEAD_ALERT_TO ?? site.email],
    replyTo: lead.email || undefined,
    subject: `${roofrError ? "[Roofr failed] " : ""}New estimate request: ${lead.services.join(", ")}, ${lead.name}`,
    html: adminLink + html,
  })
}

/** Receipt to the visitor, only when they gave an email address */
async function sendConfirmation(lead: Lead) {
  const c = contact.confirmationEmail
  const first = lead.name.split(/\s+/)[0] ?? ""
  const rows: [string, string][] = [
    ["Services", serviceLine(lead)],
    ["ZIP code", lead.zip || "(not given)"] as [string, string],
    ...(lead.address ? [["Property location", lead.address] as [string, string]] : []),
    ["Phone", lead.phone],
    ...(lead.message ? ([["Message", lead.message]] as [string, string][]) : []),
  ]
  const html = `<div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.55;color:#0b1220;max-width:560px">
    <p>Hi ${escape(first)},</p>
    <p><strong>${escape(c.heading)}</strong> ${escape(c.text)}</p>
    <p style="margin-top:24px;color:#4a5568;font-size:13px;text-transform:uppercase;letter-spacing:.08em">${escape(c.summaryLabel)}</p>
    <table cellpadding="6" style="border-collapse:collapse">${rows
      .map(
        ([k, v]) =>
          `<tr><th align="left" style="color:#4a5568;font-weight:500;vertical-align:top">${escape(k)}</th><td>${escape(v)}</td></tr>`
      )
      .join("")}</table>
    <p style="margin-top:24px">${escape(c.urgent)} <a href="${site.phone.href}">${escape(site.phone.display)}</a>.</p>
    <p>${escape(c.signoff)}<br><a href="${site.url}">${new URL(site.url).hostname}</a></p>
  </div>`
  const text = [
    `Hi ${first},`,
    "",
    `${c.heading} ${c.text}`,
    "",
    `${c.summaryLabel}:`,
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    `${c.urgent} ${site.phone.display}.`,
    "",
    c.signoff,
    site.url,
  ].join("\n")
  await sendEmail({
    to: [lead.email],
    replyTo: process.env.LEAD_ALERT_TO ?? site.email,
    subject: c.subject,
    html,
    text,
  })
}

/**
 * Delivery order (docs/scope-implementation-plan.md, A4):
 * 1. Save to the lead list (Neon, through Payload) so nothing depends on email.
 * 2. Roofr, when its API keys are set.
 * 3. Email alert to the business inbox, with one retry.
 * 4. Confirmation email to the visitor, when they gave an email.
 * The visitor sees success if the lead was saved or the alert went out. If
 * everything fails, the form shows an error with the phone number and the full
 * lead is written to the server log so it is never silently lost.
 */
export async function deliverLead(lead: Lead, ipHash: string) {
  const roofrConfigured = Boolean(
    process.env.ROOFR_API_URL && process.env.ROOFR_API_KEY
  )
  // Local development before any accounts exist: log instead of sending
  if (
    process.env.NODE_ENV !== "production" &&
    !storeConfigured() &&
    !roofrConfigured &&
    !resendConfigured()
  ) {
    console.info("[lead] Dev mode, not sent:", JSON.stringify(lead))
    return { ok: true as const, id: null }
  }

  const errors: string[] = []

  let leadId: string | null = null
  if (storeConfigured()) {
    try {
      leadId = await saveLead(lead, ipHash)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      errors.push(`Lead list: ${msg}`)
      console.error("[lead] Save failed:", msg)
    }
  }

  let roofrError: string | null = null
  let roofr: "sent" | "failed" | "skipped" = "skipped"
  if (roofrConfigured) {
    try {
      await createRoofrLead(lead)
      roofr = "sent"
    } catch (err) {
      roofrError = err instanceof Error ? err.message : String(err)
      roofr = "failed"
      errors.push(`Roofr: ${roofrError}`)
      console.error("[lead] Roofr failed:", roofrError)
    }
  }

  let alert: "sent" | "failed" | "skipped" = "skipped"
  if (resendConfigured()) {
    alert = "failed"
    for (let attempt = 1; attempt <= 2 && alert !== "sent"; attempt++) {
      try {
        await sendAlert(lead, roofrError, leadId)
        alert = "sent"
      } catch (err) {
        console.error(`[lead] Alert attempt ${attempt} failed:`, err)
        if (attempt === 1) await new Promise((r) => setTimeout(r, 800))
        else errors.push(`Email alert: ${String(err)}`)
      }
    }
  }

  let confirmation: "sent" | "failed" | "skipped" = "skipped"
  if (resendConfigured() && lead.email) {
    try {
      await sendConfirmation(lead)
      confirmation = "sent"
    } catch (err) {
      confirmation = "failed"
      errors.push(`Confirmation: ${String(err)}`)
      console.error("[lead] Confirmation failed:", err)
    }
  }

  if (leadId) {
    // The lead is already saved; a failure here must not show the visitor an error
    await recordDelivery(leadId, { roofr, alert, confirmation, errors }).catch((err) =>
      console.error("[lead] Could not record delivery:", err)
    )
  }

  if (!leadId && roofr !== "sent" && alert !== "sent") {
    console.error("[lead] NOT DELIVERED:", JSON.stringify(lead))
    return { ok: false as const, id: null }
  }
  return { ok: true as const, id: leadId }
}
