# Alderline Exteriors: client requirements, December 2026 update

Status: **discussion only, not started.** Nothing is built until Kevin approves the quote and the homepage designs.

## Overview

| | |
|---|---|
| Site | alderlineexteriors.com (Next.js + Payload, built Oct to Nov 2026) |
| This work | December redesign and scope update (new paid scope, not a revision of the original build) |
| Price | Fixed: "the price will not change" (told Kevin 5 Dec). **Amount not yet sent.** |
| Timeline | Not yet sent |
| Status | Quote stage. Nothing built. |

## Sources

- Kevin's messages on Fiverr, 5 Dec 2026.
- Brief v1: `~/Downloads/Alderline Website.docx` (19 pages, 4 wireframes). Reviewed on 5 Dec.
- **Brief v2: "Alderline Exteriors.docx", sent 5 Dec at 21:40. This is the governing brief.**
  - Saved as `docs/brief/alderline-brief-v2-2026-12-05.docx`, with the text in `docs/brief/alderline-brief-v2.txt`.
  - Reviewed 9 Dec 2026. It confirms the v1 requirements below and adds high-fidelity mockups.

## What we have told Kevin

- We can deliver everything in the document.
- Desktop and mobile homepage designs go to Kevin for approval before the rest is built.
- **The price will not change** (22:29). Everything in the document is included at the quoted price. Extra requests such as a Spanish version, a paid CRM, live Google reviews or more pages are absorbed. Quote with that in mind.
- The total price and timeline will follow after the v2 review. **Still owed.**

## Kevin's overall goals

- Premium, modern and professional, comparable to skylinexteriors.com but tailored to exteriors and Alderline's own brand (logo, blue and black palette, roofing first).
- Visually impressive but simple to use: clean, easy to navigate, fast, fully optimized for desktop and mobile.
- Ready for lead generation and conversion tracking. Paid ads for Alderline and Anchor will run later, and ads and campaign management are handled by them, not us.
- Quality and attention to detail over speed.
- The mockups show the preferred direction, and our professional input is welcome.

## Requirements (v1, confirmed by v2; v2 additions in the next section)

**Direction**
- Refine the existing site; keep the framework, CMS (Payload), hosting and working integrations.
- One light customer-facing theme, which replaces the current dark night design.
- Keep the existing sans-serif with no extra font families, so the Gambetta display serif goes.
- No new animations, auto-sliders, pop-ups, chatbots or multi-step forms.
- Within five seconds a visitor understands the services, the service area and the next action. A customer can request an estimate from a phone without visiting several pages.
- Palette: keep the brand black and blue. Fallback colours: navy #122B41, action blue #205B91, white, soft grey-blue #EEF4F8.
- H1 about 44 to 56px on desktop and 30 to 38px on mobile; body 16 to 18px.
- Content about 1200px wide, with generous section spacing.

**Navigation**
- Logo (home), Services ▾ (Roofing: Replacement, Repair, Flat Roofing; Siding; Gutters; Interior Restoration last), Projects, Service Areas, About, Contact. One "Request a Free Estimate" button.
- Full menu only at 1200px and wider; hamburger menu below that, closing on Escape.
- Bottom Call / Estimate bar on phones, hidden on the contact page and while the menu is open.
- Storm damage comes out of the menu. Its content stays as a resource. Redirect only to genuinely equivalent pages; never redirect everything to Interior Restoration.
- Footer only: Resources, Privacy, accessibility contact, the verified license, social links.

**Homepage copy and order (given word for word)**
- H1 "Roofing, Siding & Gutters Built Right. Made to Last." Supporting line given. Primary button "Request a Free Estimate", secondary "Call (773) 453-4770".
- Trust strip: Locally owned, licensee name and license number, insurance text, written estimates.
- Three service cards (Roofing, Siding, Gutters), then a smaller Interior Restoration link.
- Why Alderline: "skilled tradespeople with over 20 years of hands-on industry experience", English and Spanish.
- Real work: up to 3 genuine projects, hidden if there are none.
- Getting started: 3 steps.
- Reviews (genuine only) and service areas.
- Final call to action.

**Pages**
- Roofing overview, Roof Replacement, Roof Repair, Flat Roofing: H1s and copy given.
- Siding and Gutters: copy and FAQs given.
- **New Interior Restoration page:** copy given. No water extraction, mold or hazardous-material claims.
- Projects: genuine work only; card fields are title, city, before/during/after photos, scope, materials and summary.
- About: "A Local Team. A Clear Approach." Kevin Alvarado (General Manager) and Jeffry Ventura (Operations Manager), with bios given. Two matching headshots are needed.
- Contact: H1 "Request a Free Estimate". Hours Mon to Fri 8 AM to 4 PM CT, limited weekend appointments. Payment FAQ: cash, checks, Zelle, card, ACH.

**Service areas: 10 cities**
- Chicago, Park Ridge, Norridge, Des Plaines, Skokie, Niles, Glenview, Mount Prospect, Arlington Heights, Elmhurst.
- 5 of these are new compared with the current site.
- One hub page plus one unique page per city. Reuse existing city URLs. A page stays private until its content is genuinely useful.
- Wording: "Chicago and the surrounding suburbs". No fake offices or addresses.

**Estimate form (one shared component)**
- Single step.
- Required: name, phone and ZIP (5 digits; not rejected outside the area).
- Required service: Roofing / Siding / Gutters / Interior Restoration / Not Sure. If Roofing, an optional roof type.
- Optional: email and project details. No photo upload at launch.
- Consent line plus a privacy link. Success and error messages given word for word. Entered values are kept after an error.
- Remove the current address, company, property type and contact-preference fields.

**Landing pages for future ads**
- 3 pages: `/estimate/roofing`, `/estimate/siding`, `/estimate/gutters`, with copy given.
- One template with the form embedded and the service preset.
- Not indexed and left out of the sitemap.
- License name and number shown on the roofing page.
- Replaces or adds to the current `/lp/roof-replacement`.

**Tracking**
- GA4 with `generate_lead` only after a successful submission, plus click-to-call.
- Meta Pixel with PageView and Lead, where Lead fires once per accepted submission and never on a click or an error.
- No form data in events. Consent respected. Automatic form-data collection off.
- UTM and landing-page attribution saved with each lead (already built).

**Compliance**
- License name and number in the footer of every page (225 ILCS 335/5).
- Insurance wording only once verified.
- Warranty: general wording on the site only.
- Never publish placeholders.

**Delivery process**
- Inventory and back up the current site.
- Private staging.
- Homepage designs approved first.
- Test at 320, 390, 768, 1024, 1200 and 1440px, on iPhone Safari, Android Chrome and desktop browsers.
- Screenshots, test results and a rollback plan.
- A short editing guide.

## What v2 adds or changes (reviewed 9 Dec 2026)

**Mockups.** Seven high-fidelity mockups set the look: homepage desktop and mobile, mobile estimate form, service page, case study, contact page, and landing pages on desktop and mobile. They show layout and tone, not final pixels. Their photos come from Skyline and must not be used.

**Look**
- One light theme **with selective dark navy sections**: hero panel, final call-to-action band, contact info panel.
- White header with the real logo.
- Navy #142B3D, which replaces v1's #122B41; action blue #205B91; soft grey-blue #EEF4F8.
- Sans-serif only.
- Square buttons: white on navy, blue on light.

**Homepage (mockup headings)**
- Hero: label "CHICAGO & SURROUNDING SUBURBS", H1 "Roofing, Siding & Gutters", tagline "Built Right. Made to Last.", the copy, a white "Request a Free Estimate" button and the phone number.
- Trust strip: Locally owned / Licensed & insured* / Written estimates / English & Spanish.
  - *Only once the credentials are verified.
- "Our expertise / Built around your property.": 3 cards (Roofing, Siding, Gutters) plus an Interior Restoration line below.
- "Why Alderline / Experienced hands. A clear approach.": the 20+ years line, plus "Written estimates · Quality workmanship".
- "Real work. Real results. / Selected projects": 3 cards, hidden until real projects exist.
- "Getting started is simple.": 01 Request an estimate, 02 Review your options, 03 Schedule the work.
- Reviews and service areas, then the final navy band.
  - The mockup says "Ready to improve your exterior?"; the written copy says "Planning an exterior project?". Use the written copy and confirm with Kevin.

**Mobile**
- Hero CTA visible before scrolling; single-column form; real labels; 44px touch targets; 16px form text.
- Sticky Call / Estimate bar, hidden on Contact, on landing pages while the form is in view, and while the menu is open.
- Test at 200% zoom.

**Service-page template**
- Order: H1 + CTA → scope and benefits → service and material options → project evidence (hidden if none) → FAQs → related links → final CTA.
- Do not create a page for every material.
- Roof Replacement copy now says "designer/luxury shingles". The warranty FAQ starts with "We stand behind our workmanship."

**Case study template**
- Fields: title (service + city, no address), gallery (before/during/after if available), original condition, scope and materials, result, link to service and estimate.
- Hide unused fields. Get permission for identifiable property photos. Genuine Google reviews may link to their source.

**Contact page**
- Two-column form on desktop, plus a navy "Speak with our team" panel: phone, email, Mon to Fri 8 AM to 4 PM CT, limited weekend appointments, English & Spanish, coverage.

**Landing pages**
- Minimal header (logo and phone only, no menu), navy hero, trust line, embedded full form with the service preset, footer links (main site, privacy, license).
- Same 3 routes and copy as v1.

**Technical acceptance (stricter than v1)**
- Test network and CRM failure, retry and duplicates.
- Never show false success.
- MFA, least privilege, backups, secure secrets.
- Remove test records.
- Provide screenshots and documented test results.

## Gap: current site vs v2

| Area | Current site | v2 |
|---|---|---|
| Theme | Dark "night" design, Gambetta serif | Light with navy sections, sans-serif only |
| Motion | GSAP/Lenis reveals, logo intro | None beyond basic transitions |
| Menu | Includes Storm Damage, Reviews | Services▾, Projects, Service Areas, About, Contact |
| Interior Restoration | No page | New supporting page |
| Form | Address, company, property type, contact preference, Roofr instant estimate | Name, phone, ZIP, service (+ roof type), email, details |
| Cities | 5 | 10 (Niles, Glenview, Mount Prospect, Arlington Heights, Elmhurst are new) |
| Landing pages | `/lp/roof-replacement` | `/estimate/roofing`, `/estimate/siding`, `/estimate/gutters` |
| Tracking | GA4, Ads, UTM | + Meta Pixel (PageView, Lead) |
| About | Placeholder story | Kevin and Jeffry bios, headshots |
| Projects | Basic | Case-study template |

## Estimated work

About 10 to 12 working days, plus Kevin's homepage approval:
- Homepage design for desktop and mobile
- Re-theme across the site
- Homepage and service-page rebuild
- Interior Restoration page
- Form rebuild
- 5 new city pages with unique copy
- 3 landing pages
- Meta Pixel and consent
- Case-study template
- Contact page
- Redirects for retired URLs
- QA at 6 widths and documented tests
- Editing guide

## Revisions log

| Round | Date | Request | Result |
|---|---|---|---|
| Original build | Oct to Nov 2026 | Dark "night" luxury design, Roofr estimate, 5 town pages, Ads landing page | Built (see `client-review-status.md`) |
| Dec brief v1 | 5 Dec | Light theme, new homepage copy, Interior Restoration, simpler form, 10 cities, 3 landing pages, Meta Pixel | Reviewed; superseded by v2 |
| Dec brief v2 | 5 Dec | Updated document with 7 high-fidelity mockups | **Reviewed 9 Dec**; governs the scope |

## Status

- Quote stage. We said we can do everything and that the price is fixed.
- Owed to Kevin: the total amount and the timeline.

## Waiting on Kevin

1. The license name and number, and the insurance wording. These are launch blockers.
2. Headshots of Kevin and Jeffry, real project photos, and genuine reviews.
3. Is the Instant Roof Estimate (Roofr) staying? v1 asks for one simple form.
4. The current "Chicago NW side" page and existing town URLs: keep or rename?
5. The final band heading: "Ready to improve your exterior?" (mockup) or "Planning an exterior project?" (written copy).
6. The Meta Pixel ID (Alderline-owned) and GA4 access.
7. An accessibility contact email for the footer (support@alderlineexteriors.com?).
8. Their Google Business Profile link, to verify before launch.

## Waiting on us or Malik

1. ~~Download and review brief v2~~ done 9 Dec.
2. Send the total price and timeline (fixed quote).

## Next steps (when Kevin agrees)

1. Download "Alderline Exteriors.docx" (v2) into `docs/`, review it fully and update this file.
2. Send the total price and timeline.
3. Design the desktop and mobile homepage for approval.
