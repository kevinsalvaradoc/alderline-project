# Brief v3 changes: plan (10 Dec 2026)

**Sources:**
- `docs/brief/2026-12-10/alderline-brief-v3.docx` / `.txt`. This supersedes v2 where they differ; the written copy takes precedence over mockup text.
- 13 mockups in `docs/brief/2026-12-10/mockups/`. They are references, not exact designs; their photos are illustrative.

**Kevin's process:** approve the **desktop and mobile homepage first**, then the remaining pages.

Work so far is on branch `redesign-v2` (P1 to P7 done, not deployed; see `REDESIGN-PLAN-2026-12.md`). v3 is applied on top of it.

## What v3 changes from v2

| Area | v2 (built) | v3 (client now wants) |
|---|---|---|
| Typography | Sans only (Satoshi) | **Refined editorial serif headings** + sans body (mockups: bold serif display) |
| Roofing | Hub + 3 subpages | **One `/roofing` page** with sections `#shingle-roofing`, `#flat-roofing`, `#roof-repairs`; 301 the subpages to the matching anchors |
| Navigation | Services dropdown with roofing children | Single-level Services: Roofing, Siding, Gutters, Interior Restoration. No submenus |
| Storm page | In footer Company column | Out of navigation; redirect the retired page to the closest relevant content (roof repairs section or the storm resource article) |
| Trust strip | Locally owned / Written estimates / English & Spanish | **Experienced tradespeople (20+ years) • Written workmanship warranty • Locally owned**, with icons (mockup) |
| Homepage order | Hero, trust, services, Why, projects, process, reviews, areas, CTA | Hero, trust strip, 3 service cards (link each), Interior Restoration band, Featured projects, **The Alderline difference**, Customer reviews, Service areas + **up to 3 FAQs** (estimates, warranty, payment), English & Spanish, Final CTA. No "Getting started" section |
| Hero layout (mockup) | Navy panel + photo side by side | Full-bleed house photo with a navy gradient behind left-aligned text; trust strip directly under |
| Licensing | Trust strip once verified | Footer and About page (verified only) |
| Leadership names | Kevin Alvarado, Jeffry Ventura | **Kevin A. and Jeffry V.** everywhere, including alt text and metadata; exact legal licensee only where required |
| Roofing CTAs | Preselect service | Section CTAs may also preselect the roof subtype |
| Siding / Gutters | Separate pages | Unchanged: one page each, in-page sections, no material subpages |

Unchanged from v2: the form, contact, thank-you page, 10 city pages, the project template, 3 landing pages, tracking, privacy and QA requirements.

## Phases

### V1: Homepage (desktop + mobile), then send to Kevin for approval
1. **Serif headings:**
   - Choose a refined editorial serif close to the mockups' weight. Bold, high contrast and readable at 30 to 56 px; not a default LLM serif. Load it with `next/font`.
   - Satoshi stays for body text. Update tokens in `app/globals.css`, `--font-display` and DESIGN.md.
2. **Hero:**
   - Full-bleed photo with a navy gradient; eyebrow, H1 "Roofing, Siding & Gutters", tagline "Built Right. Made to Last.", the v3 intro, Request a Free Estimate and the phone.
   - Mobile: stacked, as in the mockup.
3. **Trust strip:** the 3 v3 items with Phosphor icons. Licensing and insurance go in the footer and About page only (when verified).
4. **Service cards:**
   - 3 cards with photo, title, the v3 one-liner and "Learn more".
   - Interior Restoration becomes a wide band under them, with an image and a navy panel, as in the mockup.
5. Featured projects ("Our Recent Work"), genuine only.
6. "The Alderline difference": the v3 copy plus 3 short points (mockup: Quality Workmanship, Durable Materials, Dependable Service).
7. Reviews (hidden until genuine) and service areas side by side, with up to 3 FAQs (estimates, warranty, payment answers from the brief) and English & Spanish.
8. Final navy CTA, then the footer.
   - Footer: logo, contact row, the four service pages, license line "(pending)" hidden until verified.
   - Mobile: the mockup's compact list cards.
9. Data migration for the home + site-settings copy (same safe pattern as before: replace only untouched defaults, skipPublish).
10. QA at 320 to 1440, then a **protected preview** and a screenshot set (desktop and mobile) for Kevin.

**Deploy safety (blocks step 10):** Vercel Preview shares Production's `DATABASE_URL` as static config. Confirm that the Neon integration branches the database for this deployment before any preview build runs migrations. If it doesn't, either set a Preview-only `DATABASE_URI` for the branch first, or get the owner's go-ahead to run the data-safe migrations on production.

### V2: Roofing consolidation (after homepage approval)
- `/roofing` follows `Alderline Exteriors Roofing Showcase.png`:
  - hero "Roofing Built to Last." plus the v3 intro;
  - trust strip;
  - in-page links;
  - three sections (Shingle Roofing, Flat Roofing, Roof Repairs), each with a photo, copy and a checklist;
  - recent roofing projects, FAQs (warranty answer shared), final CTA.
- Each section CTA preselects the subtype: `/contact?service=Roofing&roof=Roof+Replacement` etc. Add `roof` param support to the contact form.
- 301s: `/roofing/roof-replacement` to `/roofing#shingle-roofing`, `/roofing/roof-repair` to `#roof-repairs`, `/roofing/flat-roofing` to `#flat-roofing`. Note: a fragment is kept by the browser on a 308/301 only if it's in the destination, so set it in the destination.
- Remove the 3 service-page docs from the static params and the sitemap, then delete or retire them in the CMS via a migration, keeping their content merged into `/roofing`.
- Update every internal link (nav, footer Roofing column, town pages, projects `relatedService`, articles, landing `servicePath`).
- Storm page: remove it from the footer and redirect it to the closest content. Keep the resource article.
- Nav: single-level Services dropdown and mobile drawer.

### V3: Remaining pages against their mockups
- Siding, Gutters, Interior Restoration: the same one-page pattern as Roofing (mockups: Siding Showcase, Gutter Solutions, Interior Restoration).
- About ("A Local Team. A Clear Approach."): Kevin A. / Jeffry V., equal profiles with real headshots; licensing and insurance once verified.
- Projects grid and case study, Service Areas hub and Park Ridge city page, Free Estimate (contact), Thank You, Roofing landing page: align the layout, type and spacing with the mockups and the serif headings.
- Update the names in all content, alt text and metadata (data migration).

### V4: QA and handover
- Full crawl, axe, 6 widths, redirect tests (old roofing URLs and the storm page), the form end to end, events, Lighthouse on the preview.
- Provide the change list, staging URL, screenshots, test results, an editing guide and rollback steps.

## Needed from Kevin
- Approval of the homepage desktop and mobile preview before V2 and V3.
- License name and number, insurance wording, team headshots, real project photos, Google Business Profile link, Meta Pixel ID and GA4 access.
- Roofr decision (keep or email only).
- Verification of the 5 new city pages' local details.

## Status (11 Dec 2026): V1 homepage built locally, not deployed

Done:
- Serif headings site-wide: Gambetta (`font-display`, `--font-heading`), with Satoshi for body text.
- Homepage in v3 order:
  - full-bleed hero with a navy gradient (stacked on phones);
  - trust strip (Experienced tradespeople (20+ years), Written workmanship warranty, Locally owned) with icons;
  - 3 service cards and an Interior Restoration band;
  - Our Recent Work (genuine projects only);
  - The Alderline Difference with 3 points;
  - reviews (hidden until genuine ones exist);
  - service areas with up to 3 FAQs (estimates, warranty, payment) and English & Spanish;
  - final navy CTA.
  - The "Getting started" section is removed.
- Footer: the Roofing subpage column and the Storm Damage link are removed; Services lists the four pages. The licence line still shows only once it's verified.
- `trustPoints()` no longer inserts "Licensed & insured" (v3: footer and About only).
- New editable home fields: `services.cards`, `interior`, `standard.points`, `areas.languages`, `faqs`. New photo slot `interior` (stock, `placeholder: true`, Unsplash, in SOURCES.md).
- Migrations:
  - `20261210_191129_home_v3`: schema, additive only.
  - `20261210_191200_home_v3_copy`: data. It replaces only untouched v2 defaults, fills only empty new fields, and uses skipPublish.
  - Both were run on the local DB.
- QA (production build): the homepage is clean at 320 to 1440 (no overflow, one H1, no console errors, axe clean, targets at least 24 px). The full site has no axe violations; the only flags are inline text links.
- Preview screenshots: `docs/previews/2026-12-11/`.

Known: the round-trip check reports `photos.interior` as missing because the slot has no CMS upload yet; the page falls back to the default image. Content snapshots are reset to `null`.

Next: send the screenshots to Kevin for approval, then V2 (roofing consolidation, redirects, single-level nav). Deploy blocker unchanged: the Preview DB is shared with Production.

## Deployed to production (12 Dec 2026)

Deployed from `redesign-v2` (uncommitted working tree) to alderlineexteriors.com on Malik's instruction, before Kevin's homepage approval.

**Backup first:** `~/Documents/Freelancing/alderline-backups/prod-before-redesign-2026-12-12.dump` (pg_dump with Postgres 18, 87 tables). Restore with `pg_restore --clean`.

**Migration fix found in rehearsal:** on a restored copy of production, the v2 data migrations failed. They run with the current Payload config, which already expects the later v3 tables. Two changes:
- The data-only migrations were renamed to `20261210_19114x_*` so that they run after every schema migration.
- The media lookup now accepts the "-1" filename suffix used by uploads.

**Production run:**
- All 12 migrations ran: interior restoration page, 5 new towns and 3 estimate landing pages created; copy replaced only where it was untouched.
- The build pulled the content.

**Live QA:**
- Crawl of 33 pages and 38 links: no overflow, one H1 per page, no console errors, axe clean. The only flags are inline text links.
- `/lp/*` gives a 308 to `/estimate/*`.
- Form on mobile: test lead saved, the alert and confirmation emails were sent, Roofr was skipped (not configured), UTM data captured; the lead was deleted afterwards. Validation shows inline errors and focuses the first field.

**Still on v2 until V2/V3:** the roofing subpages and Roofing menu, the storm page (out of the nav, still reachable), and the other pages' layouts.

## V2 built locally (13 Dec 2026), not deployed

**Roofing:**
- `/roofing` is the one roofing page: hero "Roofing Built to Last.", trust strip, in-page links, and three sections (`#shingle-roofing`, `#flat-roofing`, `#roof-repairs`) with photo, brief copy and checklist.
- Each section's button pre-selects Roofing plus the roof type (`?roof=` on the contact form).
- Then genuine projects, v3 FAQs and the final CTA.
- Template: `ServiceShowcase` in `components/site/service-view.tsx` is used by any page whose sections have an `anchor`. Siding, Gutters and Interior Restoration can switch to it in V3.
- Shared full-bleed hero: `components/site/showcase-hero.tsx`, used by Home and Roofing.

**Redirects (308) and navigation:**
- `/roofing/roof-replacement`, `/roofing/roof-repair` and `/roofing/flat-roofing` go to the matching anchors.
- `/storm-damage-restoration` goes to `/resources/what-to-do-after-hail-or-wind-damage`.
- Services menu is single level. Storm is removed from the core services; the retired routes and storm-view are deleted.

**Migrations:**
- `20261210_191130_roofing_sections` (schema, adds `anchor` and `roofType` to service sections).
- `20261213_155100_roofing_v3` (data): roofing copy, removing storm from the core services, deleting the 4 retired pages, rewriting links in every collection and global.

**Migration ordering rules (learned here):**
- Every schema migration must sort before all data migrations, because data migrations run with the current Payload config.
- Data migrations skip on an unseeded database (`payload/migration-helpers.ts`).

**Verified:**
- Fresh DB (migrate, seed, pull, verify): only local upload filename suffixes differ.
- Rehearsal on a copy of production (backup `alderline-backups/prod-before-roofing-v3-2026-12-13.dump`): ran as expected.
- Redirects, anchors, roof pre-selection, single-level navigation.
- QA at 320 to 1440: no overflow, axe clean. The only failure is local `_next/image` of a remote blob, which works on live.

**To deploy:** `vercel deploy --prod`. The build runs the two migrations.

## Final delivery (16 Dec 2026): deployed to production

Commit `577b407` on `redesign-v2` (local; push pending). Backup before deploy: `alderline-backups/prod-before-final-2026-12-16.dump`.

**Service pages:** Roofing, Siding, Gutters and Interior Restoration are one-page layouts with brief v3 copy:
- anchored sections and quick links;
- estimate buttons that pre-select the service (and the roof type on Roofing);
- genuine projects, v3 FAQs and the closing CTA.

**Redirects:** retired roofing sub-pages and the storm page redirect (308). The Services menu is single level.

**Leadership:** "Kevin A." and "Jeffry V." in every collection, global and photo description.

**Core service summaries:** updated to v3.

**Interior Restoration photo:** uploaded to the live library.

**Migrations:**
- `20261210_191130_roofing_sections`, `20261213_155100_roofing_v3` and `20261216_100000_services_v3` ran in production exactly as rehearsed on a restored copy.
- Data steps replace only untouched defaults and skip on an unseeded database.

**Editing guide:** `docs/handover-guide.md`, plus PDF `docs/Alderline-Exteriors-Website-Editing-Guide.pdf`.

**Still from Kevin:**
- license name and number, and insurance wording;
- headshots of Kevin A. and Jeffry V.;
- real project photos;
- Google Business Profile link;
- Meta Pixel ID;
- Roofr decision;
- checks of the 5 new city pages.

**Not matched to mockups yet (layout polish, optional):** About, Projects, Service Areas and Contact. Their content is current.

## Final revisions (Kevin's brief, 17 Dec 2026): photo plan

**Rule:**
- No photo appears twice on a page, and no section photo repeats a project cover shown on the same page.
- Across pages, each photo is used once. The only repeats are towns and ad pages, which keep their existing images.
- Real Alderline photos come first; licensed stock fills the gaps (`placeholder: true`, credited in SOURCES.md).

| Page | Slot | Photo | Source |
|---|---|---|---|
| Home | Hero | `hero` → shingle ridge at sunset | real |
| Home | Roofing card | `homeRoofing` → garage roof from above | real |
| Home | Siding card | `homeSiding` → installer fitting siding over house wrap | real |
| Home | Gutters card | `gutterHome` → white gutters on a brick home | stock (existing) |
| Home | Interior band | `ceilingRepair` → ceiling repair | stock (new) |
| Home | Recent Work | project covers: new roof, sage home, garage after | real (projects) |
| Roofing | Hero | `roofing` → shingle ridge from above | real |
| Roofing | Shingle Roofing | `evening` → light gray shingles with gutter | real |
| Roofing | Flat Roofing | `flatParapet` → reflective commercial flat roof | real |
| Roofing | Roof Repairs | `roofRepairWork` → roofer repairing shingles or flashing | stock (new) |
| Roofing | Projects | new roof, flat roof (covers) | real |
| Siding | Hero | `sidingHero` → blue-gray home finished | real |
| Siding | Installation | `sidingInstall` → new siding going up beside a window | real |
| Siding | Repairs | `sidingRepair` → worn, damaged siding (before) | real |
| Siding | Soffit, Fascia & Trim | `soffit` → soffit under the overhang | stock (new) |
| Siding | Projects | sage home, garage after, blue-gray in progress | real |
| Gutters | Hero | `guttersHero` → roofline with gutters | stock (new) |
| Gutters | Installation | `gutterSeamless` → seamless gutter run | stock (new) |
| Gutters | Repairs & Downspouts | `gutterDownspout` → downspout and drainage | stock (new) |
| Gutters | Gutter Guards | `gutterGuard` → guard over a gutter | stock (new) |
| Gutters | Fascia | `fascia` → fascia board at the roof edge | stock (new) |
| Interior | Hero | `interiorRoom` → finished restored room | stock (new) |
| Interior | Drywall & Ceilings | `interior` → drywall finishing | stock (existing) |
| Interior | Painting & Insulation | `painting` → wall painting | stock (new) |
| Interior | Flooring | `flooring` → flooring installation | stock (new) |
| Interior | Trim & Finish Carpentry | `trimCarpentry` → trim install | stock (new) |
| About | Hero | `about` → sage siding in progress | real |
| Contact | Hero | `contact` → tan garage siding | real |

## Final revisions deployed (19 Dec 2026)

Commits `fd33942`, `c54e4e5`, `58e1afc`; deployed to production after the backup `alderline-backups/prod-before-deploy-2026-12-19.dump`. The build log matched the rehearsal exactly.

**Live checks:**
- 4 forms (Contact and 3 ad pages): saved in Leads; alert and confirmation emails delivered; test leads deleted.
- Redirects, robots, sitemap, noindex and canonical URLs pass. No old wording and no photo repeats on any page.
- `call_click` and `generate_lead` were verified in a browser with a dummy GA ID: `generate_lead` fires only after a successful request.
- Rate limit (5 per 10 minutes) and the minimum-fill-time spam check behave correctly.

**Open (client):**
- **GA4 and Search Console:** the IDs in Vercel are empty.
- **Meta Pixel:** no ID set.
- **Admin:** production has NO admin users (`/api/users/init` gives `initialized: false`), so the create-first-user screen is open. Malik chose to leave it until Kevin sends his admin email.

**Reports:**
- `docs/technical-confirmation-2026-12-18.md` and its PDF.
- Editing guide updated, with its PDF.

## Incident fixed (20 Dec 2026): new photos missing from Blob storage

**Problem:** after the 19 Dec deploy, the live mobile check found that 9 of the 11 photos the `final_photos` migration uploaded during the Vercel build returned 404. Their media records (ids 33 to 41) had correct URLs, but the files were never written to Blob.

**Cause:** `toCms` resolves fields with `Promise.all`, so the migration uploaded several files in parallel during the build. Only the first upload of each burst (roofer, drywall) landed.

**Fix:** uploaded the 9 files from `public/images/photos/` to Blob one at a time, under the exact stored file names (no database or code change). Then verified all images on /siding, /gutters and /interior-restoration (direct and `/_next/image`) return 200 and render on mobile.

**Rule for future migrations:** upload media one at a time (resolve photos before `toCms`, or never upload inside a resolver), then HEAD-check every new Blob URL after the deploy.
