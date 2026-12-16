import "server-only"

import { createHash } from "node:crypto"

import config from "@payload-config"
import { getPayload } from "payload"

import type { Lead } from "./validate"

/** The lead database is optional in local development without Postgres */
export const storeConfigured = () =>
  Boolean(
    (process.env.DATABASE_URI || process.env.DATABASE_URL) &&
      process.env.PAYLOAD_SECRET,
  )

const client = () => getPayload({ config })

/** One-way hash of the visitor IP, so rate limiting never stores the raw IP */
export const hashIp = (ip: string) =>
  createHash("sha256")
    .update(`${ip}:${process.env.PAYLOAD_SECRET ?? ""}`)
    .digest("hex")
    .slice(0, 32)

/**
 * Shared rate limit across all server instances: recent leads from the same
 * visitor. Returns false (allow) if the database can't be reached, so an
 * outage never blocks a real customer.
 */
export async function recentLeadCount(ipHash: string, windowMs: number) {
  if (!storeConfigured()) return 0
  try {
    const payload = await client()
    const { totalDocs } = await payload.count({
      collection: "leads",
      overrideAccess: true,
      where: {
        and: [
          { ipHash: { equals: ipHash } },
          {
            createdAt: {
              greater_than: new Date(Date.now() - windowMs).toISOString(),
            },
          },
        ],
      },
    })
    return totalDocs
  } catch (err) {
    console.error("[lead] Rate-limit lookup failed:", err)
    return 0
  }
}

export async function saveLead(lead: Lead, ipHash: string) {
  const payload = await client()
  const doc = await payload.create({
    collection: "leads",
    overrideAccess: true,
    data: {
      status: "new",
      name: lead.name,
      phone: lead.phone,
      email: lead.email || undefined,
      zip: lead.zip || undefined,
      address: lead.address || undefined,
      services: lead.services,
      roofType: lead.roofType || undefined,
      propertyType: lead.propertyType || undefined,
      contactBy: lead.contactBy || undefined,
      message: lead.message,
      landingPage: lead.landingPage,
      referrer: lead.referrer,
      utmSource: lead.utmSource,
      utmMedium: lead.utmMedium,
      utmCampaign: lead.utmCampaign,
      utmTerm: lead.utmTerm,
      utmContent: lead.utmContent,
      gclid: lead.gclid,
      gbraid: lead.gbraid,
      wbraid: lead.wbraid,
      ipHash,
    },
  })
  return String(doc.id)
}

type Status = "sent" | "failed" | "skipped"

export async function recordDelivery(
  id: string,
  result: {
    roofr: Status
    alert: Status
    confirmation: Status
    errors: string[]
  }
) {
  try {
    const payload = await client()
    await payload.update({
      collection: "leads",
      id,
      overrideAccess: true,
      data: {
        roofr: result.roofr,
        alert: result.alert,
        confirmation: result.confirmation,
        deliveryErrors: result.errors.join("\n") || undefined,
      },
    })
  } catch (err) {
    console.error("[lead] Could not record delivery status:", err)
  }
}
