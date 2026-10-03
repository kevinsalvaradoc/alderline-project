# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Homeowners on Chicago's north and northwest side and nearby suburbs (Park Ridge, Des Plaines, Skokie, Norridge and others pending). They arrive mostly on mobile, often after a storm, a leak, or when an aging roof, siding or gutter system needs replacement. Their job: decide whether Alderline is trustworthy and get a price or an estimate with the least effort.

## Product Purpose

Marketing and lead-generation site for Alderline Exteriors LLC, a new exterior contractor at 2842 N Milwaukee Ave, Chicago, IL 60618. Four core services: Roofing (replacement, repair, asphalt shingles, flat roofing), Siding, Gutters (seamless), Storm Damage & Restoration. Every page pushes to one of three actions: Call (773) 453-4770, Request an Estimate (/contact form), or Instant Roof Estimate (Roofr widget). Success: leads in Roofr, local search ranking via unique town pages, PageSpeed 90+ mobile.

## Positioning

The only local competitor that lets a homeowner see a roof price online (Instant Roof Estimate). One company coordinating all major exterior trades. Aim: J&P Exteriors' level of trust content with a cleaner, more modern design.

## Operating Context

- Next.js App Router, TypeScript, Tailwind v4, shadcn (base-ui), bun. Every page statically generated, full text in View Page Source (the client checks).
- Content currently lives in a typed local content layer (`lib/content/`) shaped like the planned Sanity schema; Sanity, Roofr API, Resend and GA4 are wired later once accounts exist in Alderline's name.
- Mobile: fixed bottom CTA bar with the three actions. Desktop: same three in the header and at the end of every service and town page.

## Capabilities and Constraints

- Illinois roofing license number (225 ILCS 335/5) must appear in the footer of every page; pending. Site does not go live without it.
- Insurance wording (815 ILCS 513): we inspect, document with photos and a written report, and do the repair. Never "we handle your claim", never imply filing, negotiating, deciding coverage or covering a deductible.
- Windows, tuckpointing and interior restoration appear only inside Storm Damage & Restoration, never as standalone services. Nav must allow a Windows page later.
- Reviews page built but hidden (noindex, unlinked) until real reviews exist.
- Pending from client: hours, warranty terms, siding materials, flat roof systems, final 10 towns (5 confirmed: Chicago NW side, Park Ridge, Des Plaines, Skokie, Norridge), whether the street address is public, owner story, Roofr pricing, license number.
- US English.

## Brand Commitments

- Logo received (`public/brand/`): roofline mark in near-black and royal blue (#0B4FD6 range), heavy geometric wordmark "ALDERLINE" with "EXTERIORS" spaced below in blue. Brand colors come from the logo until the client confirms a palette.
- Voice: plain, confident, no filler. Values: clear and responsive communication; professional estimates and documentation; quality workmanship and attention to detail; clean job sites; honest recommendations; one company coordinating all exterior components; strong follow-up.
- Mission line: "Alderline was created with the goal of building an exterior company that homeowners can rely on for clear communication, quality workmanship, transparency, and a professional experience from the initial inspection through completion."

## Evidence on Hand

- Logo files only. No project photos, no reviews, no license, insurance, certifications, review counts, warranty terms or owner story yet.
- Never fabricate: reviews, review counts, "Licensed & Insured" badges, certification logos, years in business, owner names, warranty years, prices, financing.
- Placeholder imagery: neutral architectural stock of homes and roofs (no people, no crews), each marked in code as a placeholder to replace with client photos.

## Product Principles

1. Trust is shown through process and specifics, never through claims that are not yet true.
2. Every page ends in the three actions; the Instant Roof Estimate is the differentiator and stays prominent.
3. Mobile first: thumb-reachable actions, fast loads, no layout shift.
4. Local specificity beats generic copy; town pages must be genuinely unique.
5. The client edits everything, so structure content as data, not hard-coded prose.

## Accessibility & Inclusion

WCAG AA contrast, visible focus states, labelled form fields, 44px minimum tap targets, reduced-motion respected.
