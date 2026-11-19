# Alderline: scope implementation plan

Internal. Source: `~/Downloads/Documents/Alderline-Review.pdf` (16 Nov 2026), checked against the code on 17 Nov 2026.
Change from the review: **everything the review listed as "out of scope / quote separately" is now treated as in scope.** That adds Google Ads conversion tracking, call tracking, the customer confirmation email, our own lead store with an admin list, and Ads landing pages to the twelve client requests.

**CMS decision (17 Nov 2026): Payload CMS on Neon Postgres, not Sanity.** Payload 3 installs inside this Next.js app, so the editor is a built-in page at `alderlineexteriors.com/admin`, the content lives in the client's own Postgres database (Neon), and leads are just another collection in the same admin. Compatibility checked: `@payloadcms/next@3.93.0` supports `next >=16.3.3 <17` (we're on 16.3.6) and React 19.2.x (we're on 19.2.8).

Trade-offs to keep in mind:
- The brief and our message to the client promised **Sanity**. We tell the client, framed as: editor on their own domain, data in their own database, no CMS seats or plan to pay for.
- **Publishing (decided 17 Nov 2026): rebuild on publish.** Saving in /admin calls a Vercel Deploy Hook; edits are live in about two minutes, not "seconds" as the brief says. Pages stay fully static and the live site never queries the database. Tell the client "about two minutes".
- Vercel has no persistent disk, so uploaded photos go to **Vercel Blob** (`@payloadcms/storage-vercel-blob`).
- Schema changes need committed Payload migrations, run on every deploy.
- Payload's supported Next range now limits how we upgrade Next. Pin exact versions, and add Payload updates to the maintenance checklist.
- The build reads Neon (pages stay statically generated), so every Vercel environment needs `DATABASE_URI`. Use the Neon Vercel integration so each preview deploy gets its own database branch and previews never touch production data.

## Status (17 Nov 2026): code complete

Everything below is built and verified locally (typecheck, lint, production build, Lighthouse, WebKit + Chromium smoke tests including a real form submission into the leads list). What remains needs the client's accounts or information.

| Item | Status |
|---|---|
| A. Lead pipeline | Done. Leads saved to Payload before Roofr/Resend, per-destination status, shared DB rate limit + fill-time check, confirmation email, test script. Roofr waits on API access. |
| B. Tracking | Done. Ads tag, lead + call conversions, enhanced conversions, gclid/gbraid/wbraid capture, Consent Mode defaults, call tracking (Google forwarding numbers or a CallRail-style script). Needs GA4/Ads IDs and conversion labels. |
| C. Compliance | Done. Licensee name field; "specialize" wording fixed. License number waits on the client. |
| D. Conversion content | Done. Roof-first home, roof replacement sales blocks (proof, what you receive, protection, decking), case-study fields, bios, repetition removed. Copy drafted only from confirmed facts; slots wait for client wording/policy/project facts. |
| E. Ads landing pages | Done. `/lp/roof-replacement`, template reusable from /admin. |
| F. Performance | Mobile medians (3 runs, local): Contact 91, Park Ridge 91, About 90, LP 90, Roof replacement 89, Home 88, Projects 87. Desktop 94-99. A11y and best practices 100 everywhere. Also fixed: the estimate form was missing from the static HTML (contact page). Re-measure on the live domain. |
| G. Payload | Done. All content in /admin (8 globals, 6 collections, photo library, leads with CSV export), seed + pull with a verified round trip, publish hook, branded admin, migrations. |
| H. Handover | `docs/handover-guide.md` (client-facing) with accounts list and monthly check. |

### Go-live steps (in order)

1. Vercel (client's account): add **Neon** and **Vercel Blob** from the Marketplace. They set `DATABASE_URI` and `BLOB_READ_WRITE_TOKEN`. Enable Neon preview branching.
2. Add env vars: `PAYLOAD_SECRET` (`openssl rand -hex 32`), `RESEND_API_KEY`, `RESEND_FROM`, `LEAD_ALERT_TO`, then GA4/Ads/call-tracking IDs as they arrive.
3. Create a Deploy Hook (Settings > Git, branch master) and set `VERCEL_DEPLOY_HOOK_URL`.
4. Deploy. `vercel-build` runs migrations and pulls content (empty DB = defaults).
5. Seed production once from a laptop with the production `DATABASE_URI` and `BLOB_READ_WRITE_TOKEN`: `NODE_ENV=production bun run content:seed` (uploads photos to Blob), then redeploy.
6. Open /admin, create our admin account (the first account is always Admin), invite the client's staff.
7. Vercel Firewall: rate-limit rule on `POST /api/estimate` (e.g. 10/min per IP).
8. Test lead with `bun run test:lead https://<domain>` and check the Delivery tab.
9. DNS at Network Solutions, Search Console verification + sitemap, Rich Results Test, PageSpeed on the live domain.

## Where the code stood before this work (17 Nov 2026)

| Area | Today | File |
|---|---|---|
| Content | All in TS files, already typed and shaped like a CMS schema. No CMS installed. Single root layout wraps everything (header, footer, motion, GA). | `lib/content/*`, `lib/content/types.ts`, `app/layout.tsx` |
| Leads | Route: honeypot, in-memory rate limit (per instance, resets on cold start), validation, Roofr (env-gated, endpoint unconfirmed), Resend alert with retry. Nothing is stored. | `app/api/estimate/route.ts`, `lib/leads/deliver.ts` |
| Analytics | GA4 tag env-gated (`NEXT_PUBLIC_GA_ID`), GSC meta env-gated. Events: call_click, email_click, form_start, form_submit, estimator_*, cta_click. No Ads tag, no conversions, no consent mode. | `app/layout.tsx`, `lib/analytics.ts` |
| License | Footer + About render `site.licenseNumber` when set. No licensee name. | `lib/content/site.ts`, `components/site/footer.tsx` |
| Home | Hero gives roofing, siding, gutters equal weight. Order: hero, services, craft, featured projects, Standard, process, before/after, reviews, areas, resources, CTA. | `app/page.tsx`, `lib/content/home.ts` |
| Roof replacement | Generic `ServiceView`; no project proof near top, no "what you receive", no property protection, no unexpected-repair policy. | `lib/content/services.ts`, `components/site/service-view.tsx` |
| Projects | 5 real projects, no town/date. Type lacks `duration` and `challenges`. | `lib/content/projects.ts` |
| Team | Names + roles only, no bio field. | `lib/content/pages.ts:144` |
| Flat roofing | "We specialize in…" at `services.ts:569` and `:623`. | `lib/content/services.ts` |
| Repetition | `projectProcess` on Home + About; values on About + Standard pillars on Home; mission on Home (Standard quote) + About; process + "difference" on every service page. | several |
| Speed (mobile) | Home 80 (first-visit logo curtain delays LCP), Contact 83, About 82, Projects 87 (hero photos). | `app/layout.tsx` intro script, `app/globals.css:454` |

## Work list

Every item below is in scope. **C** = needs something from the client before it can be finished (we build it data-gated so it ships empty and fills in later).

### A. Lead pipeline (requests 7, + lead store, confirmation email)
1. **Lead store + admin list.** Save every lead to the database before anything else runs, so no lead depends on Roofr or Resend. A Payload `leads` collection in Neon, written from the route through Payload's Local API. In `/admin` it's a sortable, filterable list with status (new / contacted / quoted / won / lost), internal notes, service, source/UTM/gclid, and CSV export. Access rules: only the server can create leads; only logged-in staff can read or update them; nobody can create one from the admin UI.
2. **Google Sheet route, only if needed.** With leads already in Neon, a backup sheet is no longer needed for safety. Build it only if Roofr has no API on the client's plan, as the brief's Sheet > Zapier > Roofr path.
3. **Roofr.** Keep the adapter, confirm endpoint and payload once access arrives. **C** (Roofr access / API key).
4. **Delivery order:** save to Neon > Roofr (or Sheet route) > Resend alert > customer confirmation. The visitor sees success if the lead was saved or the alert went out. Each lead's record keeps a per-destination status, so failed Roofr pushes show up in the admin list and the alert flags them.
5. **Customer confirmation email** through Resend, only when the visitor gave an email. Plain, branded, no promises beyond "we'll contact you"; content in `lib/content` (later the Payload `site-settings` global).
6. **Rate limit hardening.** Replace the per-instance Map with a shared limit: Vercel Firewall rate-limit rule on `/api/estimate` (Pro plan, no code) and, if we want it in code, Upstash Redis. Keep the honeypot; add a minimum fill-time check.
7. Update `scripts/send-test-lead.ts` to exercise every destination.

### B. Tracking (request 8, + Ads conversions, call tracking)
1. **Google Ads tag** alongside GA4 (`NEXT_PUBLIC_GADS_ID`), env-gated, after-interactive so it doesn't touch speed.
2. **Conversions:** form submit (fired on the thank-you page with the lead's service, once per lead), call click, and enhanced conversions with hashed email/phone where given. GA4 key events importable into Ads as the fallback. Persist `gclid` / `gbraid` / `wbraid` in the attribution capture and pass them into the lead record and alert.
3. **Consent Mode v2** defaults (US-only audience, so granted by default, but the hook is there).
4. **Call tracking:** CallRail-style dynamic number insertion. All phone numbers already come from `site.phone`; wrap them in one `PhoneLink` with a swap class so the provider's script replaces display + `tel:` for ad visitors only. Business schema and footer NAP keep the real number (local SEO). Script lazy-loaded, env-gated. **C** (client's CallRail account).
5. GA4 + GSC go live once IDs arrive. **C**.

### C. Compliance and claims (requests 6, 9)
1. Add `licenseeName` next to `licenseNumber`; show "Illinois roofing license #… (licensee)" in footer, About, Ads landing pages. **C** (number + name).
2. Rewrite "specialize" to "we install TPO, EPDM and torch-down modified bitumen". Re-check commercial roofing, coatings and commercial storm claims against the confirmed list; soften or gate anything unconfirmed. **C** for the final capability list.

### D. Conversion content (requests 1, 2, 3, 4, 5)
1. **Homepage roof-first.** New hero copy leading on shingle roof replacement; roof replacement as the lead service card and primary CTA (`?service=roofing`); featured projects (roof project first) moved up to second section. **C** for final wording; we draft from confirmed facts and swap.
2. **Repetition cleanup.** One home for each idea: process lives on About (Home gets a 3-step summary linking to it, or drops it); values live on About, Home keeps the Standard pillars only if they say something different; mission appears once (About); service pages keep their own service-specific process but drop generic blocks.
3. **Roof replacement as the main sales page.** New optional `ServicePage` blocks: `proof` (featured project result near the top, pulled from projects), `deliverables` (what the customer receives), `protection` (property protection + cleanup), `unexpectedRepairs` (decking/rot policy). Rendered in `ServiceView` only when filled. **C** for receivables, protection routine and the decking policy.
4. **Projects as case studies.** Add `duration`, `challenges` (and confirm `town`, `completed`) to `Project`; render a case-study facts strip + challenge/solution section on project pages. **C** per project.
5. **Bios.** Add `bio` (and optional `photo`) to team members; short two-column layout on About. Renders without a bio as today. **C** for text.

### E. Google Ads landing pages (new)
1. Route group `app/(landing)/lp/[slug]` with its own minimal layout: logo, phone, no main nav, no footer links out except legal; form above the fold on desktop, sticky call/estimate on mobile.
2. `noindex`, excluded from sitemap, canonical to self. Copy from `lib/content/landing.ts` (later a Payload `landing-pages` collection, so the client can make new ones).
3. Start with **Roof Replacement** (main ad target). Further pages (e.g. roof repair, flat roofing, storm) reuse the template; decide count.
4. Built to the 90+ mobile target from day one (single hero image, no intro, minimal JS).

### F. Performance and testing (request 11)
1. **Home:** stop the logo curtain from delaying LCP. Options in order of preference: skip the intro on mobile and on ad/landing traffic; or render the hero underneath so LCP paints at t=0 and the curtain is a pure overlay fade that Lighthouse doesn't count. Measure both.
2. **Contact / About / Projects:** hero photos re-encoded at the right sizes (real photos are larger than the old stock), correct `sizes`, `fetchPriority="high"` only on the true LCP image, lower quality under scrims, preload where needed.
3. Re-run Lighthouse mobile + desktop on every page template, target 90+ mobile, save reports to `docs/lighthouse/`.
4. Manual QA on iPhone Safari, Android Chrome, desktop Chrome/Safari/Edge (BrowserStack or real devices); log results.

### G. Payload CMS on Neon, and handover (requests 10, 12)

**G0 Foundation** (done in phase 2, because the leads collection needs it)
1. `bun add payload @payloadcms/next @payloadcms/db-postgres @payloadcms/richtext-lexical @payloadcms/storage-vercel-blob sharp graphql`, pinned to exact versions.
2. **Restructure `app/` into two route groups**, each with its own root layout:
   - `app/(site)/…`: every current page, plus the current `layout.tsx` (header, footer, motion, GA, fonts).
   - `app/(payload)/admin/[[...segments]]` and `app/(payload)/api/[...slug]`: Payload's admin and REST routes, with Payload's layout.
   
   This keeps GSAP, Lenis, GA and the site header off the admin, and keeps Payload's CSS and JS off the public pages. `robots.ts`, `sitemap.ts`, icons and the OG images stay where they resolve today. `not-found` moves under `(site)`. `/api/estimate` keeps its URL.
3. `payload.config.ts`: Postgres adapter on Neon's **pooled** connection string (`DATABASE_URI`), Vercel Blob for media, Lexical editor, `PAYLOAD_SECRET`, and `serverURL = site.url`.
4. Read `node_modules/next/dist/docs` first (route groups with multiple root layouts, `09-revalidating.md`, and how `next.config` interacts with `withPayload`).
5. Collections: `users` (client staff and us, with roles admin/editor) and `leads`. Migrations through `payload migrate:create`, committed. The Vercel build command becomes `payload migrate && next build`.
6. Admin branding: logo, favicon, colors, a "Leads" dashboard view first, and the title "Alderline Admin". This counts as UI work, so the repo's UI skills rule applies.
7. Neon and Vercel Blob added through the Vercel Marketplace on the client's Vercel account (Alderline's name, billed to them, free tiers to start). Neon branch per preview deploy.

**G1 Content model**: globals and collections that mirror `lib/content/types.ts` one to one
- Globals: `site-settings` (NAP, hours, license number and licensee, warranty, social, credentials, feature flags, review link), `home`, `about`, `contact`, `privacy`.
- Collections: `services`, `towns`, `projects` (with duration, challenges, before/after pairs, gallery), `reviews` (published flag), `articles` (blocks), `team`, `landing-pages`, `media` (alt text required; a `placeholder` checkbox for stock), `leads`, `users`.
- Every page type gets an SEO group (meta title, description, share image) with fallbacks to today's behavior.
- Hard rules become field validation where possible. Reviews need a source and date. Credentials and license fields get help text ("only once verified"). Bracketed placeholders stay supported.

**G2 Seed**: a `scripts/seed-payload.ts` that imports every TS content file and every photo in `public/images` (to Blob, with alt text and the placeholder flag), so nothing gets retyped. Idempotent, so it can run against preview branches.

**G3 Data layer**: `lib/content/*` keeps its exports and shapes, but reads through Payload's Local API (`getPayload({ config })`, a direct DB query in-process, no HTTP). Components don't change. Results are cached with tags per document/collection, and pages stay statically generated with full text in the HTML.

**G4 Live edits**: `afterChange` / `afterDelete` hooks on each collection and global revalidate only the affected tags/paths (no webhook needed, because Payload runs inside the same app). Edits go live within seconds. Optional: Payload Live Preview and drafts for pages.

**G5 Images**: `next/image` reads Blob URLs (add the Blob host to `images.remotePatterns`), keeping AVIF/WebP, `sizes` and the quality settings. Payload's `sharp` generates the focal point and sizes.

**G6 Retire the TS content** once the seed is verified (keep the types; they become `payload-types.ts`-backed). Update CLAUDE.md, which currently says content lives in `lib/content/` and is shaped for Sanity.

**G7 Handover guide** for the client: log in, edit a page, add a project with photos, add a town page, publish a review, switch features on, read and update leads, export leads. Plus the accounts list and where each env var lives.

**G8 Launch**: domain DNS at Network Solutions, sitemap submission, Rich Results Test. **C** (DNS access).

### H. Ongoing maintenance
Not code. A monthly checklist in the handover guide: Payload + Next updates (within Payload's supported Next range), Neon storage and Blob usage check, Lighthouse re-run, a test lead through every destination, a Search Console check, and a database backup check (Neon point-in-time restore window).

## Order of implementation

Ordered by what blocks Google Ads, then by dependency. Each phase ends with typecheck, build, and a check on the preview deploy.

| Phase | Work | Why here | Client-blocked? |
|---|---|---|---|
| 1 | C1 licensee field, C2 claims wording, A6 rate limit, B1–B3 Ads tag + conversions + gclid capture | Small, code-only, and they're the legal/measurement blockers for ads | Only the actual IDs and number |
| 2 | G0 Payload foundation (route groups, config, Neon, Blob, users, migrations), then A1 leads collection, A4 delivery order, A5 confirmation email, A7 test script | Lead safety before any paid traffic. The route-group restructure happens once, early, before more pages are added | Roofr (A3) |
| 3 | D1 homepage, D3 roof replacement sales page, D4 case-study fields, D5 bios, D2 repetition (still in TS files) | Roof replacement page is the ad landing target. The content shape settles here, so the collections in phase 6 mirror the final shape | Wording, policy, project facts, bios (built data-gated) |
| 4 | E landing page template + roof replacement LP, B4 call tracking | Needs phase 3 content and phase 1 tracking | CallRail account |
| 5 | F1–F3 performance to 90+ on every template incl. LP | After the content/layout changes, so we measure the final pages | No |
| 6 | G1–G6 content collections, seed, Local API data layer, revalidation hooks, images, retire TS content | Biggest job. Doesn't block ads; done once the content model has settled | No |
| 7 | F3 re-run, F4 cross-browser QA, G7 handover guide, H checklist, G8 launch | Final verification on the CMS-backed build | DNS, GA4/GSC access, license |

## What to ask the client now
- **CMS change:** tell them we're using Payload (editor at their own `/admin`, data in their own database) instead of Sanity, and why.
- Wording: homepage hero + CTA, service descriptions, both bios.
- Roof replacement facts: what the customer receives, property protection, cleanup routine, unexpected-repair (decking) policy.
- Each project: town, month/year, duration, materials, challenges.
- Capabilities: exact list (flat systems, commercial, coatings).
- License: licensee name and number.
- Access: Vercel (to add Neon + Blob from the Marketplace), Roofr (+ API key), GA4, Search Console, **Google Ads account ID**, **CallRail (or chosen provider) account**, DNS at Network Solutions. The email addresses of the people who should get admin logins.
- Gentle note on their sample copy re-using "Thoughtful Execution" / "careful planning, clear communication, and quality workmanship".
