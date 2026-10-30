import { NextResponse, type NextRequest } from "next/server"

import { deliverLead } from "@/lib/leads/deliver"
import { parseLead } from "@/lib/leads/validate"

/*
 * Per-instance rate limit: 5 requests per IP per 10 minutes. Good enough for
 * spam bursts; swap for a shared store (e.g. Upstash) if abuse shows up.
 */
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 5
const hits = new Map<string, number[]>()

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}

export async function POST(request: NextRequest) {
  const isJson = request.headers
    .get("content-type")
    ?.includes("application/json")
  let body: Record<string, unknown> = {}
  if (isJson) {
    body = await request.json().catch(() => ({}))
  } else {
    // Without JavaScript the form posts form-data; keep every checked service
    const form = await request.formData().catch(() => null)
    if (form) {
      body = Object.fromEntries(form)
      body.services = form.getAll("services")
    }
  }

  const respond = (status: number, data: object, redirectTo: string) =>
    isJson
      ? NextResponse.json(data, { status })
      : NextResponse.redirect(new URL(redirectTo, request.url), 303)

  // Honeypot: real people never see or fill this field
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return respond(200, { ok: true }, "/thank-you")
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  if (limited(ip)) {
    return respond(
      429,
      { ok: false, message: "Too many requests. Please call us instead." },
      "/contact?error=rate#estimate"
    )
  }

  const parsed = parseLead(body)
  if (!parsed.ok) {
    return respond(
      400,
      { ok: false, errors: parsed.errors },
      "/contact?error=invalid#estimate"
    )
  }

  const result = await deliverLead(parsed.lead)
  if (!result.ok) {
    return respond(
      502,
      { ok: false, message: "We could not send your request. Please call us." },
      "/contact?error=send#estimate"
    )
  }
  return respond(200, { ok: true }, "/thank-you")
}
