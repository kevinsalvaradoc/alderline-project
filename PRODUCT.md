# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Homeowners on Chicago's north and northwest side and nearby suburbs (Park Ridge, Des Plaines, Skokie, Norridge and others pending). They arrive mostly on mobile, often after a storm, a leak, or when an aging roof, siding or gutter system needs replacement. Their job: decide whether Alderline is trustworthy and get a price or an estimate with the least effort.

## Product Purpose

Marketing and lead-generation site for Alderline Exteriors LLC, a new exterior contractor at 2842 N Milwaukee Ave, Chicago, IL 60618. Four core services: Roofing (replacement, repair, asphalt shingles, flat roofing in TPO, EPDM and torch-down modified bitumen, plus roof painting and coatings), Siding (vinyl, fiber cement, wood, metal, stone and brick veneer), Gutters (seamless aluminum, guards, repairs), Storm Damage & Restoration. Residential and commercial. Every page pushes to two actions: Request an Estimate (/contact form) and Call (773) 453-4770. The Instant Roof Estimate (Roofr widget) is built but switched off (`site.features.instantEstimator`) until the final phase before launch, at the client's request (Oct 2026). Success: leads in Roofr, local search ranking via unique town pages, PageSpeed 90+ mobile.

## Positioning

A premium, architectural exterior company rather than a typical contractor (client, Oct 2026): craftsmanship, attention to detail, transparent communication and property protection, without exaggerated claims. One company coordinating all major exterior trades. The Instant Roof Estimate returns as a differentiator at launch. Aim: one of the best-looking and best-performing exterior contractor sites in the Chicago market.

## Operating Context

- Next.js App Router, TypeScript, Tailwind v4, shadcn (base-ui), bun. Every page statically generated, full text in View Page Source (the client checks).
- Content is edited in Payload CMS at /admin (Neon Postgres, photos in Vercel Blob); saving triggers a rebuild, live in about two minutes. Typed defaults in `lib/content/`. Roofr API, Resend, GA4, Google Ads conversions and call tracking are wired and switch on with the client's account IDs.
- Mobile: fixed bottom bar with Call and Request an Estimate. Desktop: both in the header and at the end of every page.

## Capabilities and Constraints

- Illinois roofing license number (225 ILCS 335/5) must appear in the footer of every page; pending. Site does not go live without it.
- Insurance wording (815 ILCS 513): we inspect, document with photos and a written report, and do the repair. Never "we handle your claim", never imply filing, negotiating, deciding coverage or covering a deductible.
- Storm Damage & Restoration covers roofing, siding and gutters for residential and commercial properties. Windows, tuckpointing and interior repairs are not advertised unless the client confirms them (client, Oct 2026). Nav must allow a Windows page later.
- Reviews, testimonials, featured projects, before/after, credentials and warranty sections are all data-gated: they render only when real, verified data exists. Reviews page stays noindex and unlinked until then.
- Pending from client: hours, warranty terms, siding materials, flat roof systems, final 10 towns (5 confirmed: Chicago NW side, Park Ridge, Des Plaines, Skokie, Norridge), whether the street address is public, owner story, Roofr pricing, license number.
- US English.

## Brand Commitments

- Logo received (`public/brand/`): roofline mark in near-black and royal blue (#0B4FD6 range), heavy geometric wordmark "ALDERLINE" with "EXTERIORS" spaced below in blue. The logo is used unchanged (reverse version on dark grounds). Layout and mood follow the client's Oct 2026 mock; the palette is held to the logo's own colors (near-black, deep navy, bright logo blue) until the client explicitly asks for a change. Logo blue is the one action color.
- Voice: plain, confident, no filler. Values: clear and responsive communication; professional estimates and documentation; quality workmanship and attention to detail; clean job sites; honest recommendations; one company coordinating all exterior components; strong follow-up.
- Mission line: "Alderline was created with the goal of building an exterior company that homeowners can rely on for clear communication, quality workmanship, transparency, and a professional experience from the initial inspection through completion."

## Evidence on Hand

- Logo files only. No project photos, no reviews, no license, insurance, certifications, review counts, warranty terms or owner story yet.
- Never fabricate: reviews, review counts, "Licensed & Insured" badges, certification logos, years in business, owner names, warranty years, prices, financing.
- Placeholder imagery: neutral architectural stock of homes and roofs (no people, no crews), each marked in code as a placeholder to replace with client photos.

## Product Principles

1. Trust is shown through process and specifics, never through claims that are not yet true.
2. Every page ends in a clear action: Request an Estimate or Call. Premium feel never hides the action.
3. Mobile first: thumb-reachable actions, fast loads, no layout shift.
4. Local specificity beats generic copy; town pages must be genuinely unique.
5. The client edits everything, so structure content as data, not hard-coded prose.

## Accessibility & Inclusion

WCAG AA contrast, visible focus states, labelled form fields, 44px minimum tap targets, reduced-motion respected.
