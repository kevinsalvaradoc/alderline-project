# Alderline redesign plan (brief v2, December 2026)

Brief: `docs/brief/alderline-brief-v2.txt` (+ `.docx` and 7 mockups). Requirements and gap list: `docs/CLIENT-REQUIREMENTS-2026-12.md`.

**Safety**
- The live site (alderlineexteriors.com) stays on `master` and is tagged `pre-redesign-2026-12` for rollback.
- All work happens on the branch `redesign-v2`. Kevin reviews protected Vercel preview deploys, and each preview gets its own Neon database branch.
- Nothing merges to `master` until Kevin approves and the launch gates pass.

## Phases

| Phase | Work | Gate |
|---|---|---|
| **P0 Setup** ✅ | Branch `redesign-v2`, backup tag `pre-redesign-2026-12`, URL inventory (`docs/url-inventory-2026-12.txt`, 27 URLs), local database | Done 9 Dec |
| **P1 Design system + homepage** ✅ built locally 9 Dec | Light theme with navy sections, sans-serif type, blue CTAs; header, footer and mobile bar; homepage in the v2 order and copy; desktop and mobile | **Kevin approves the homepage (preview link) before P2** |
| **P2 Service pages** ✅ built locally 9 Dec | Shared service template; Roofing hub and its 3 pages, Siding, Gutters; new Interior Restoration page | |
| **P3 Company pages** ✅ built locally 9 Dec | About (Kevin and Jeffry bios), Projects case-study template, Reviews (gated), Storm content kept as a resource plus redirects | |
| P4 Contact and form | One shared estimate form (v2 fields, roof type shown only for Roofing), success and error copy, failure and retry handling, Contact page with navy info panel | |
| P5 Service areas | Hub plus 10 cities (5 new, with unique copy; incomplete pages stay private) | |
| P6 Landing pages and tracking | `/estimate/roofing`, `/estimate/siding`, `/estimate/gutters` (noindex, preset form); GA4 `generate_lead`, click-to-call, Meta Pixel PageView and Lead, consent | |
| P7 QA and launch | Widths 320, 390, 768, 1024, 1200, 1440; failure, retry and duplicate tests; Lighthouse; screenshots and test report; editing guide; merge with rollback plan | Kevin approves staging, then credentials and launch gates |

## Blocked on Kevin (does not stop P1 and P2)
- License name and number, and insurance wording
- Roofr decision
- Headshots and photos
- Meta Pixel ID and GA4 access
- Final CTA heading

## P1 notes (9 Dec)

**Theme**
- Light theme only: next-themes forced to light and the toggle removed.
- Navy #142B3D, action #205B91, soft #EEF4F8.
- Satoshi only; headings in bold Satoshi, Gambetta no longer loaded.
- Buttons and section labels simplified (no effects). First-visit logo curtain off.

**Header and footer**
- Header: always white, menu Services▾ / Projects / Service Areas / About / Contact, full menu from 1200px.
- Services menu: Storm Damage out, Interior Restoration in last. Its page comes in P2, so the link 404s until then.
- Footer: v2 columns, hours, Accessibility link, social links when set, no giant wordmark.
- Every CTA reads "Request a Free Estimate".

**Homepage**
- v2 order and copy, using Alderline's own photos.
- "Licensed & insured" appears automatically once the license and insurance are verified.

**Content**
- New field `home.cta.heading` (migration `20261209_163017_home_cta_heading`).
- Data migration `20261209_170000_redesign_v2_copy` swaps the old default copy for v2's, only where it is unchanged, with skipPublish.
- Tested locally; `verify-content` reports Round trip OK.

**Still to do in P1:** protected preview deploy for Kevin's approval.

## P2 notes (9 Dec)

**Template**
- `ServiceView` follows v2's order: H1 + CTA → scope and benefits → options → other roofing pages → real project evidence (hidden if none) → FAQs → related services and towns → plain navy band.
- Removed sales blocks stay in the CMS but are no longer rendered.
- `PageHero` is now a navy panel beside the photo, sitewide; no backdrop or parallax. `CtaBand` is now plain navy.

**Interior Restoration**
- New page at `/interior-restoration` with v2 copy and 2 FAQs that keep the scope limits.
- Schema migration `20261209_173428_interior_restoration_service` adds the new service option.
- Data migration `20261209_173500_interior_restoration_page` creates the page and links the existing photo.

**v2 copy on the 6 existing pages**
- Heading and intro on Roofing, Roof Replacement, Roof Repair, Flat Roofing, Siding and Gutters.
- v2's approved FAQs on Roofing, Siding and Gutters; duplicate older questions removed, the rest kept.
- Migration `20261209_180000_services_v2_copy` replaces only untouched text and keeps the photos.

**Verified**
- Migrations run locally; all 8 service pages have their photos.
- `verify-content`: Round trip OK.
- Lint clean; build passes (67 pages).

## P3 notes (9 Dec)

**About**
- v2 copy: "A Local Team. A Clear Approach.", intro with the 20+ years line (it refers to the tradespeople), English and Spanish.
- Kevin and Jeffry: equal profiles with v2 bios. Headshots appear automatically when uploaded.
- Interior Restoration added to the capabilities; coverage worded as v2 does.
- Migration `20261209_181000_about_v2_copy` replaces only untouched text.

**Projects (case study)**
- New optional fields `condition` and `result` (migration `20261209_174953_project_condition_result`).
- Layout per the mockup: title with service and city, large photo beside a "Project details" panel (condition, solution from scope and materials, result, facts; the summary shows when those are empty), then description, before/after, gallery, related service and next project links, closing band.
- Unused fields stay hidden.

**Elsewhere**
- Closing band default now reads "Planning an exterior project? Get a clear estimate from our local team."
- Storm Damage stays as a resource (footer), and the Reviews page stays noindex and unlinked until real reviews exist.

**Verified:** Round trip OK, lint clean, build passes.

## P4 to P7 notes (9 Dec)

**P4 form and contact**
- One shared form: name, phone, ZIP (5 digits) required; service required (Roofing, Siding, Gutters, Interior Restoration, Not Sure); the roofing subtype shows only when Roofing is chosen (CSS, works without JS); email and project details optional.
- Errors appear beside each field and entered values are kept.
- Brief v2 success and error copy.
- Contact page: navy "Speak with our team" panel.
- Migrations: `20261209_175859_lead_form_v2` (zip column, enum values) and `20261209_183000_contact_towns_v2` (contact copy).
- Spam timer fix: a submission sent under 2.5 s used to show a fake success and drop the lead. It now validates first and returns a retryable error.

**P5 cities**
- Niles, Glenview, Mount Prospect, Arlington Heights and Elmhurst added (`lib/content/towns-new.ts`), created by the `contact_towns_v2` migration.
- All 10 are on the hub, the homepage chips, the footer and the sitemap.
- Owner must verify the local facts before launch (permits wording, history, weather).

**P6 landing pages and tracking**
- `/estimate/roofing`, `/estimate/siding` and `/estimate/gutters`: one template, noindex, kept out of the sitemap.
- The form has the service preset, plus phone, the trust line, privacy and main-site links.
- `/lp/*` redirects with 308 and keeps UTMs. Migration: `20261209_190000_landing_pages_v2`; the old roof-replacement page becomes roofing only if it is unedited.
- GA4: `generate_lead` (plus `form_submit`) only after the server accepts the lead; `call_click` is unchanged.
- Meta Pixel (`components/site/meta-pixel.tsx`, env `NEXT_PUBLIC_META_PIXEL_ID`):
  - PageView on load and on client-side navigation; Lead once per accepted lead, with the lead id as eventID.
  - `autoConfig` off, no advanced matching, Global Privacy Control respected.
- Google Ads `user_data` (hashed phone and email) is now sent only when `NEXT_PUBLIC_GADS_ID` is set.
- The mobile Call/Estimate bar is hidden on Contact and while a landing form is in view.

**P7 QA (local production build)**
- 37 pages crawled at 390 and 1440 px; key pages also at 320, 768, 1024 and 1200 px.
- No horizontal overflow, one H1 per page, no console errors, 38 internal links with none broken, no axe WCAG 2.2 AA violations (fixed: project card contrast on light grounds).
- Form end to end:
  - empty, bad ZIP and bad email show inline errors;
  - a 500 shows the error, keeps values and fires no Lead;
  - success goes to /thank-you with one `generate_lead` and one Lead, and a refresh fires nothing.
- Leads store service, ZIP, roof type, UTMs and landing page; the test leads were deleted.
- Not run locally: Lighthouse on the deployed preview, real devices, and 200% zoom by hand.
