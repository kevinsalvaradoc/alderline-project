import { NextResponse, type NextRequest } from "next/server"

import { deliverLead } from "@/lib/leads/deliver"
import { hashIp, recentLeadCount } from "@/lib/leads/store"
import { parseLead } from "@/lib/leads/validate"

/*
 * Two rate limits, 5 requests per visitor per 10 minutes:
 * - per instance, in memory (cheap first line against bursts)
 * - shared, by counting the visitor's recent leads in the database, so the
 *   limit holds across serverless instances and cold starts.
 * A Vercel Firewall rate-limit rule on /api/estimate adds an edge layer.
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

  // Without JavaScript, errors go back to the page the form was on (an ad
  // landing page or /contact), never somewhere else
  const from = (() => {
    try {
      const ref = new URL(request.headers.get("referer") ?? "")
      if (ref.origin === new URL(request.url).origin && /^\/(contact|estimate\/[\w-]+)$/.test(ref.pathname)) return ref.pathname
    } catch {}
    return "/contact"
  })()
  const back = (error: string) => `${from}?error=${error}#estimate`

  // Honeypot: real people never see or fill this field (a neutral name, so
  // browsers don't autofill it). Logged, so a mistaken drop can be traced.
  if (typeof body.hp_note === "string" && body.hp_note.trim() !== "") {
    console.warn("[lead] honeypot filled; request dropped")
    return respond(200, { ok: true }, "/thank-you")
  }


  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  // Validation first: a person correcting a typo is not counted against the limit
  const parsed = parseLead(body)
  if (!parsed.ok) {
    return respond(400, { ok: false, errors: parsed.errors }, back("invalid"))
  }

  // Too fast to be a person (JS submissions only; no-JS posts have no timer).
  // Never a silent fake success: a person who autofilled quickly just sends
  // again (the timer has passed by then); a bot gets no success.
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 2500) {
    return respond(400, { ok: false, message: "Please try again." }, back("send"))
  }

  if (limited(ip)) {
    return respond(429, { ok: false, message: "Too many requests. Please call us instead." }, back("rate"))
  }

  const ipHash = hashIp(ip)
  if ((await recentLeadCount(ipHash, WINDOW_MS)) >= LIMIT) {
    return respond(
      429,
      { ok: false, message: "Too many requests. Please call us instead." },
      back("rate")
    )
  }

  const result = await deliverLead(parsed.lead, ipHash)
  if (!result.ok) {
    return respond(
      502,
      { ok: false, message: "We could not send your request. Please call us." },
      back("send")
    )
  }
  return respond(200, { ok: true, id: result.id }, "/thank-you")
}
