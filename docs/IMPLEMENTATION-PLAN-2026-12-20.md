# Alderline: implementation plan for Kevin's 20 Dec revisions

**Requirements:** `docs/REVISION-REQUIREMENTS-2026-12-20.md`; Kevin's exact words are in `docs/REVISION-WORDING-2026-12-20.md`.

**Approach:** we don't ask Kevin anything before building. Every open point gets a working assumption, listed below. After the live site is updated, we send him the changes together with these assumptions as short questions.

**Rules we follow:**
- Keep the current design and structure.
- Content stays editable in /admin.
- Data migrations replace only untouched defaults, run after every schema migration, skip on an unseeded database, and upload media **one at a time** (the 20 Dec incident).
- Backup and rehearsal on a production copy before every deploy.
- Nothing is committed without being asked.

## Assumptions (to confirm with Kevin after launch)

| # | Open point | What we build for now |
|---|---|---|
| A1 | Roofing before the license is issued ("keep regulated roofing offers and solicitations unpublished") | One automatic switch: **roofing offers are live only when a license number is saved in Site settings.** While it's empty: the roofing page stays up as information; its section buttons say "Ask About Roofing" and open Contact without pre-selecting a roofing subtype; `/estimate/roofing` temporarily redirects (307) to `/roofing` and stays out of ads; the roofing SEO title uses the neutral "Roofing in Chicago" wording. Once the number is entered, everything switches on with no developer needed. |
| A2 | Two homepage hero descriptions | Use the **latest**: "Protect your property and improve its appearance with quality roofing, siding and gutter solutions. Honest recommendations, clear estimates and dependable workmanship from start to finish." |
| A3 | Interior Restoration: flooring and trim in one section (his sheet) or two (live) | **Keep the two sections and their photos.** His one description is split between them, word for word. |
| A4 | "Leave a Review" link | Use his Google Business Profile link for **Read Google Reviews**. Hide **Leave a Review** until a write-a-review link is saved in Site settings. |
| A5 | Co-Owner titles | Use them exactly as he wrote them. |
| A6 | Where the two new standard FAQs go (commercial, Spanish) | Homepage FAQs (up to five) and the Contact page FAQs. Service pages keep their own questions. |
| A7 | Which steps "How It Works" uses | His homepage "How It Works" wording (Request an Estimate, Review Your Options, Enjoy the Results). Contact keeps "What Happens Next". |
| A8 | Read Google Reviews button style | Primary (solid blue), and Leave a Review outline, as in his sketch. |

## Phase 0: Preparation
1. Fresh production backup (`alderline-backups/prod-before-dec20-revisions-<date>.dump`).
2. Snapshot the current defaults (`old-defaults-1220.json`) **before** editing, for the migrations' "untouched" check.
3. Restart Docker and the QA tools (`photos.mjs`, `crawl.mjs`, `tech-live.mjs`).

## Phase 1: Sitewide
1. **Standard answers:** one source of truth in `lib/content/` for the five answers (warranty, free estimates, payment, commercial, Spanish). Use it in the home, service, contact and landing FAQs. A data migration replaces the old answer text wherever it's still untouched.
2. **Footer:** add the Google Business Profile, Facebook and Instagram through `site.social` (already editable; the footer renders it). Set `site.googleReviewUrl` to the profile link.
3. **License switch (A1):**
   - `roofingOffersLive()` in `lib/content/site.ts`, true only when `licenseNumber` is set;
   - use it in the roofing page buttons (`ServiceShowcase` section CTAs), `/estimate/[slug]` (roofing redirect when off), the sitemap and the roofing metadata;
   - update the admin help text on the license field to explain the switch.
4. **SEO titles:** apply his table (home, siding, gutters, interior, projects, service areas, city-page pattern; roofing per A1) through each page's `seo.title` in the CMS. Data migration, untouched only.
5. **Calls to action and mobile:** check that every service page and ad page has a visible Request a Free Estimate on mobile above the fold and after each section, that the sticky mobile bar never covers fields, and that there's no horizontal scroll from 320 to 1440 px.

## Phase 2: Homepage (`app/(site)/page.tsx`, `lib/content/home.ts`, home fields)
1. **New order:** Hero → Trust bar → Services (with the Interior band) → **Customer reviews** → Recent work → **The Alderline Difference** → **How It Works** → **Service areas** → **FAQs** → Final CTA.
2. **Hero:** description per A2. The eyebrow, H1, tagline and buttons stay as they are.
3. **Trust bar:** "Experienced Installation Crews", "Written Workmanship Warranty", "Locally Owned & Operated" (site `trustPoints`; data migration).
4. **Customer reviews:**
   - new lead "Real experiences from customers who have trusted Alderline Exteriors with their properties.";
   - Google Reviews row with Read Google Reviews (primary) and Leave a Review (A4);
   - shown now, since the profile link exists; review cards appear once published.
5. **The Alderline Difference:** eyebrow "WHY CHOOSE ALDERLINE", the new lead and four points (Honest Recommendations, Clear Estimates, Experienced Installation Crews, Work We Stand Behind) with four icons in a 2 by 2 grid (desktop) or stacked (mobile).
6. **How It Works (new):**
   - home field group `howItWorks` (eyebrow, heading, lead, 3 steps), editable;
   - Phosphor icons (CalendarCheck, ClipboardText, HouseLine), step labels "STEP 01" to "03", then a Request a Free Estimate button.
7. **Service areas and FAQs as two sections:** areas first (heading, lead, town links, View Service Areas, English and Spanish line), then FAQs with the standard answers (A6).
8. **Schema:** new fields `howItWorks`, `standard.points` (fourth point: content only), `reviews.lead` (exists). One schema migration for any new columns, then `bun run generate`.

## Phase 3: Service pages (`lib/content/services.ts`, `ServiceShowcase`)
1. **Roofing:** new hero description, three section descriptions (word for word); keep the checklists; buttons per A1.
2. **Siding:** new hero description and three section descriptions.
3. **Gutters:** new hero description and four section descriptions. Strengthen with FAQs from his "customers want to know" list, worded only from facts we have:
   - "Why are my gutters overflowing?"
   - "Do I need 5-inch or 6-inch gutters?"
   - "Are gutter guards worth it?"
4. **Interior Restoration:**
   - new hero description;
   - Drywall & Ceilings and Painting & Insulation text;
   - his Flooring, Trim & Finish Carpentry text split across our two sections (A3);
   - **"Our Approach" becomes "Our Restoration Process."**: a 3-step block (Assess, Plan, Restore) with icons (MagnifyingGlass, ClipboardText, HouseLine), rendered from `page.process`. That field already exists in the type, so check the CMS fields too.
5. **Educate:** check each page answers his questions (repair or replace, materials, price factors, appearance), using existing content first and his wording where given.
6. **Data migration:** per page, replace the hero and section text only while untouched (same pattern as `services_v3` / `final_photos`).

## Phase 4: About, Service Areas, Contact, landing pages
1. **About:**
   - new hero description;
   - Our Story heading and two paragraphs;
   - team roles "General Manager & Co-Owner" and "Operations Manager & Co-Owner", with the new bios;
   - **Our Mission** (new field `mission`, rendered as a quiet statement band).
2. **Service Areas:**
   - new hero heading and description;
   - the communities paragraph;
   - the permits paragraph (replacing any older permit wording);
   - check the map shows all ten communities.
   - City pages unchanged.
3. **Contact:**
   - new hero description;
   - "What Happens Next" with his three steps (Initial Consultation, Property Assessment, Written Estimate);
   - FAQs per A6;
   - form unchanged.
4. **Landing pages:** keep all three. Siding and gutters get clear mobile calls to action. Roofing follows A1.

## Phase 5: Tracking (website side)
1. **Already built:** `form_start`, `form_submit`, `generate_lead` (success only), `call_click`, `email_click`, plus landing page, UTM and click IDs saved with each lead. Confirm `email_click` fires from every email link.
2. **Search Console:** the verification meta tag is supported (`NEXT_PUBLIC_GSC_VERIFICATION`). It works once Kevin provides access or a code.
3. **No new paid integrations.**

## Phase 6: Testing
1. **Local:** `tsc`, `lint`, `build`.
2. **Fresh database:** migrate → seed → pull → verify ("Round trip OK"; only upload-name suffix differences).
3. **Production rehearsal:** restore the backup, migrate twice (the second run must be a no-op), pull, build.
4. **QA crawl** (320 to 1440 px): overflow, one H1, console, axe, links, no retired paths, **no old wording** (grep for each replaced sentence), **no repeated photos** (`photos.mjs`).
5. **License switch tests:** with no number, the roofing buttons and `/estimate/roofing` redirect behave per A1. With a test number, everything is live. Remove the test number.
6. **Events test** with a dummy GA ID (`events.mjs`): phone, email, form start, success-only lead.
7. **Independent code review** (a second agent) of the diff and the migrations.
8. **Visual review** of the homepage, four service pages, About, Contact and Service Areas at 1440 and 390 px.

## Phase 7: Release
1. Commit as Kevin (repo identity), but only when asked.
2. Deploy when asked: production backup, `vercel deploy --prod`, then check the build log against the rehearsal.
3. **Live checks:**
   - all pages and photos (the Blob HEAD check);
   - the four forms (test leads, then delete them);
   - redirects, sitemap and noindex;
   - the license switch behaviour.
4. **Update the docs:** the editing guide (How It Works, Mission, license switch, social and review links) and its PDF.
5. **Message to Kevin:** the summary of changes and the assumptions A1 to A8 as short questions, plus the outstanding items (GA4 ID, Search Console access, Meta Pixel ID if wanted, admin email, write-review link, project photos).
