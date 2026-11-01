# Alderline website: where everything stands

Thank you for the detailed review. Below is each of your points, what is done, what needs something from you, and what we recommend next.

**Status key:**
- **Done:** built and working on the preview.
- **Needs you:** built and ready, but waiting on information or accounts from you.
- **Later:** planned for the final phase before launch.

## 1. Design and luxury appearance: Done

The whole site has been redesigned in the direction of your mock:
- **Look:** dark night-lit home photography, an elegant serif for headings, and alternating light and dark sections. The colors come straight from your logo (deep navy, near-black and your logo blue). If you would like a different accent color, we can change it in one place.
- **Logo:** your logo is used as is (the white version on dark sections).
- **Animation:**
  - A short logo intro on the first visit.
  - Headlines build word by word.
  - Photos reveal as you scroll and drift slowly with the mouse.
  - Your mission statement lights up word by word as you scroll.
  - The process steps light up one by one.
  - The service-area map draws its routes.
  - The towns band speeds up with your scrolling.
  - A large Alderline wordmark rises in the footer.
  - Smooth scrolling and page-to-page transitions.
- **Light and dark mode:** both work.
- **Mobile:** gets the same premium treatment, with a full-screen menu and a fixed Call / Request an Estimate bar.

The photos are high-quality licensed stock for now. Your own project photos will replace them.

## 2. Homepage: Done

**New headline:** "Roofing, Siding & Gutters. Built to a Higher Standard."

**The page flows in this order:**
1. Hero
2. Trust points
3. Complete Exterior Solutions
4. "In the details" (how we build a roof)
5. The Alderline Standard
6. Our process
7. Where we work
8. Homeowner guides
9. "Let's Elevate Your Exterior."

**Waiting on your material:** featured projects, a before-and-after slider and customer reviews are built into the homepage. They appear automatically as soon as we add your real photos and reviews.

## 3. Portfolio: Done (needs your photos)

- The example projects have been removed.
- **Each project gets its own page with:**
  - a cover photo
  - before-and-after sliders
  - a photo gallery with full-screen view
  - the town, the service, the scope of work and the materials
- **Linking:** projects link to their service and town pages automatically.
- **Projects page:** you can filter by service and town, with an animated rearrangement.
- **Adding a project:** this is just filling in a form. No redesign is needed.

**Needs you:** project photos (10 to 20 to start), with the town, service, date, and before/after pairs where you have them.

## 4. Service pages: Done

**Each of the 7 pages has its own content.** The pages are:
- Roofing
- Roof Replacement
- Roof Repair
- Flat Roofing
- Siding
- Gutters
- Storm Damage & Restoration

**Each page now includes:**
- options and materials
- how we install
- the benefits
- what we do differently
- FAQs
- related projects (once you have photos)
- local links
- estimate buttons

The repeated sections were removed.

**Needs you:** which siding materials and flat roof systems you install, so we can name them specifically.

## 5. About, trust and credibility: Done (needs your details)

- **The About page includes:**
  - your story and mission
  - The Alderline Standard
  - the full process, from consultation to final walkthrough
- **Credentials, warranty and reviews** are built and only appear once real, verified information exists. We will not show badges or reviews we cannot back up.

**Needs you:**
- your Illinois roofing license number (required by law before launch)
- your insurance details
- any certifications or manufacturer relationships
- your warranty terms
- a few lines about yourself
- your Google reviews or Google Business Profile link

## 6. Lead generation: Done (needs your accounts)

**The estimate form has been redesigned:**
- service buttons, pre-selected from whichever page the visitor came from
- optional email
- preferred contact method (call, text or email)
- clear error messages

**Spam protection:** a hidden trap field and rate limiting.

**Where submissions go:** to Roofr, with an instant email alert to you.

**Calls to action:** "Request an Estimate" and "Call" sit on every page and in the mobile bar.

**Needs you:** Roofr access and an API key, plus the Resend account. We will then run real test submissions end to end.

## 7. SEO: Done (needs Search Console)

- **On every page:**
  - unique titles and descriptions
  - a correct heading structure
  - clean URLs
  - internal links between services, towns, projects and guides
- **Structured data:** business, service, FAQ, breadcrumb and article markup.
- **Search setup:** sitemap and robots.txt.
- **Sharing:** every page has its own branded preview image when shared on social media or in messages.
- **Search Console:** verification support is built in. It only needs your verification code.
- **Security:** security headers are on, and the www address redirects to your main domain.
- **Keyword plan:** a page-by-page map is in `docs/seo-keyword-map.md`.
- **The preview address is not indexed:** it is hidden from Google until your real domain is connected, so the preview never competes with the live site.

**Needs you:** Google Search Console and Google Analytics access. After launch we submit the sitemap there.

## 8. Local SEO: Done for 5 towns

- **5 town pages, each unique:** Chicago northwest side, Park Ridge, Des Plaines, Skokie and Norridge. Each covers:
  - the local housing stock
  - the weather
  - permit rules, checked against each city's own website
  - local FAQs
- **Your business details** are the same everywhere, matching what will be on your Google Business Profile.

**Needs you:** please confirm the next 5 towns (Glenview, Northbrook, Arlington Heights, Wilmette, Mount Prospect). We will write and verify each one before it goes live.

## 9. Content changes: Done

- "What you can expect" is now **"The Alderline Standard."**
- "Ready when you are" is now **"Let's Elevate Your Exterior."**
- Generic and repeated sections have been rewritten.

## 10. Instant Roof Estimator: Later

As you asked, it is switched off and every estimator button now goes to the regular estimate request. It is fully built and turns back on in the final phase once your Roofr pricing is set.

## 11. Speed and performance: Done (final run after launch)

Google Lighthouse results on the preview build:

| Page | Mobile performance | Desktop performance | Accessibility | Best practices |
|---|---|---|---|---|
| Home | 90 | 100 | 100 | 100 |
| Roof Replacement | 92 | 100 | 100 | 100 |
| Contact | 91 | 95 | 100 | 100 |

- **Stability:** layout shift is near zero on every page, and no scripts block the page.
- **Animations:** they load after the page is ready, so they never slow the first view. Visitors who turn off motion in their device settings get a calm, still version.
- **SEO score:** it shows 69 on the preview only because the preview is deliberately hidden from Google. It will read 100 on your domain.
- **Full reports:** in `docs/lighthouse/`.
- **After launch:** we will re-run Google PageSpeed Insights on the live domain.

## 12. Blog and long-term growth: Done

- **A new Resources section, with three guides:**
  - What decides the cost of a roof replacement in Chicago
  - Shingle and flat roofs on Chicago homes
  - What to do after hail or wind damage
- **More articles:** new articles, projects, reviews and towns can be added without touching the design.
- **Editing it yourself:** once Sanity (the content editor) is set up in your name, you can update all of this yourself.

## 13. Launch checklist: Later

At launch we will do the following:
- check every link, button, menu and form
- connect your domain, with redirects and www handled
- confirm indexing and the sitemap in Search Console
- send test estimate requests and confirm the alerts arrive
- confirm Analytics conversion events (calls and form submissions)
- confirm all company details, credentials and legal text against your documents

## Our additional recommendations

1. **Google Business Profile.** Set it up or verify it with the exact same name, phone number and service area as the website. It is the biggest driver of local Maps results.
2. **Ask every customer for a Google review.** A simple text with your review link after each final walkthrough. Real reviews then flow onto the website.
3. **A photo routine on every job.** Take before, during (the details: flashing, underlayment) and after photos from the same angles. This feeds the portfolio, the before-and-after sliders and social media. We can send you a simple shot list.
4. **Call tracking (optional).** A tracking number lets you see which calls come from the website versus other advertising.
5. **Financing, only if real.** If you offer financing through a lender, a short section helps larger projects. We will only add it once it is in place.
6. **A Windows page later.** The menu is ready for it if windows become a standalone service.

Thank you,
Malik

## Confirmed by you (Nov 2026) and now on the site

1. **Roofing systems:** asphalt shingles, TPO, EPDM and torch-down modified bitumen. Roof painting and coating is now listed as a service on the Roofing and Flat Roofing pages; detailed coating-system claims wait until you confirm which systems you use.
2. **Siding:** vinyl, fiber cement, wood, metal, and stone and brick veneer.
3. **Gutters:** seamless aluminum gutters with color options, standard and larger downspouts, gutter guards and repairs.
4. **Roof replacement timing:** approximately 1 to 3 days for a typical residential shingle roof, shown as an estimate that larger or complex roofs, weather and unexpected conditions can change.
5. **Permits:** when a permit is required for our work, Alderline takes care of obtaining it. The wording does not imply every project needs one.

## Still to come from you

- Photos of your own work. Stock photos stay in place until then.
- Licensing, insurance and warranty details. These appear only once verified.
- Access to set up email delivery (a Resend account in Alderline's name and DNS access for alderlineexteriors.com) so estimate requests reach your inbox.
