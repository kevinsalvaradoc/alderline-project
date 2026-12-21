# Alderline: QA test plan (20 Dec 2026 revisions)

**What is tested:** the local production build, using the production content after the 20 Dec migration (rehearsal database).
**Sizes:** 320, 375, 390, 414 (phones), 768 (tablet), 1024, 1280, 1440, 1920 (desktop).
**Rule:** every case passes, or is listed with a screenshot, the cause and the fix. Minor details count: spacing, alignment, wrapping, punctuation, capitalisation, hover/focus states and icon alignment.

## 1. Homepage (what Kevin will look at first)

**Order and copy**
1. The sections run in this order: Hero, Trust bar, Services with the Interior band, Customer Reviews, Recent Work, The Alderline Difference, How It Works, Service Areas, FAQs, Final call to action.
2. Every text matches `docs/REVISION-REQUIREMENTS-2026-12-20.md` word for word: hero description (A2), trust bar labels, reviews lead, the four Difference points, the How It Works steps and the five FAQ answers.
3. No old wording: "20+ years", "initial inspections", "ACH bank transfers", "We stand behind our workmanship", "Getting started is simple", "Quality Workmanship".

**Layout and detail**
4. **Hero:**
   - the H1 and tagline wrap cleanly at 320 px;
   - the buttons stay on one line or stack evenly;
   - the phone number is not cut off.
5. **Trust bar:** three items with icons, aligned on one baseline on desktop and stacked neatly on phones, with no orphaned word.
6. **Reviews:**
   - Read Google Reviews is the solid primary button and opens Google in a new tab (`rel="noopener"`);
   - Leave a Review is hidden (no link yet);
   - no empty review grid and no stray divider.
7. **Difference:** a 2 by 2 grid on desktop (equal heights, borders aligned) and stacked on phones; each icon matches its point.
8. **How It Works:**
   - Step 01 to 03, icons aligned to the label;
   - cards of equal height on desktop;
   - the button is centred;
   - on phones the cards stack, with no extra gap before the button.
9. **Service Areas:** ten town links, tap targets of at least 44 px, wrapping without a lonely last chip at common widths; the language line is visible.
10. **FAQs:**
    - five questions;
    - opening and closing works by mouse, keyboard (Enter/Space) and touch;
    - the + rotates;
    - an open answer doesn't shift the layout sideways;
    - the FAQ schema in the HTML matches the visible text.
11. **Final band:** both buttons readable (contrast), with the phone number in tabular figures.
12. **Section backgrounds** alternate without two neighbours sharing a colour where it looks like one block, and dividers aren't doubled.

## 2. Service pages: Roofing, Siding, Gutters, Interior Restoration
1. **Hero:** heading kept, new description word for word, breadcrumb, buttons.
2. **In-page links** jump to the right section; the sticky header doesn't cover the section heading (scroll margin).
3. **Each section:** photo, heading, Kevin's text word for word, checklist, button. Photos are not repeated within a page.
4. **Roofing while no license number is set (A1):**
   - section buttons read "Ask About Roofing";
   - no link anywhere on the site carries `service=roofing` or `roof=`;
   - `/estimate/roofing` returns 307 to `/roofing`;
   - `/lp/roof-replacement` → `/estimate/roofing` → `/roofing`.
5. **Roofing FAQs:** the repair-or-replace answer and the new price question.
6. **Gutters FAQs:** the three new questions come first, then the existing ones; no duplicates.
7. **Interior:**
   - four sections (drywall, painting & insulation, flooring, trim) with the split text;
   - "Our Approach" is gone, including from the in-page links;
   - "Our Restoration Process." shows Assess, Plan, Restore with the magnifying glass, clipboard and house icons.
8. **Warranty answer:** the new standard text on all four pages.
9. **Closing band:** the button works and, on Roofing, doesn't pre-select roofing.
10. **Siding and Gutters buttons** pre-select their service on the form.

## 3. Estimate form (Contact and the ad pages)
1. **Required fields** (name, phone, ZIP):
   - an empty submit shows an error under each field, focus goes to the first error, and screen readers announce the errors;
   - optional fields are marked as optional.
2. **Phone:**
   - accepts (773) 453-4770, 7734534770 and +1 773 453 4770;
   - rejects too few digits.
3. **ZIP:** accepts 60618; rejects 6061 and letters.
4. **Email:** optional; when given, an invalid address is rejected.
5. **Query strings:**
   - `?service=siding` pre-checks Siding;
   - `?service=roofing&roof=Roof%20Repair` pre-checks both (this only happens once the license is set);
   - unknown values are ignored without error.
6. **Submit button:** disabled and labelled while sending; a double click sends once.
7. **Success:** goes to the thank-you page.
8. **Error state** (server down or rate-limited): a clear message, with the phone number as the fallback.
9. **Spam protections:**
   - the hidden honeypot field stays hidden from people and from keyboard focus;
   - submitting in under 2.5 seconds is rejected gracefully;
   - the 6th submission within 10 minutes is rate-limited with a clear message.
10. **Mobile:**
    - correct keyboards (tel, email, numeric ZIP);
    - inputs at least 16 px (no iOS zoom);
    - the sticky Call / Estimate bar never covers a focused field or the submit button.
11. **Long input** (a 2,000-character message, or a name with accents or an apostrophe such as O'Brien or José) is accepted and shown correctly.

## 4. About, Contact, Service Areas, town pages
1. **About:**
   - the new intro;
   - Our Story with its heading and two paragraphs;
   - the team cards: "Kevin A., General Manager & Co-Owner" and "Jeffry V., Operations Manager & Co-Owner" with the new bios;
   - the Mission quote;
   - no license or insurance claims while not set.
2. **Contact:**
   - the new intro;
   - What Happens Next (Initial Consultation, Property Assessment, Written Estimate);
   - five FAQs, with the payment answer reading "ACH payments";
   - the form.
3. **Service Areas:**
   - hero "Serving Chicago & the Surrounding Suburbs.";
   - the new description, the communities paragraph and the permits text word for word;
   - the permit FAQ no longer says "Alderline takes care of obtaining it";
   - the commercial FAQ uses the standard answer.
4. **Map:**
   - all ten towns are labelled with no overlaps at 768 to 1920 px;
   - hover and keyboard focus show a ring;
   - every town link works;
   - on phones the list shows instead of the map.
5. **Town pages (all ten):** 200; local content intact; the title follows "Roofing, Siding & Gutters in {Town}, IL | Alderline".

## 5. Header, footer, navigation, sitewide
1. **Desktop nav:** the Services menu opens on hover and on keyboard; the current page is marked.
2. **Mobile menu:**
   - opens and closes;
   - focus is trapped and Esc closes it;
   - the body doesn't scroll behind it;
   - all links work.
3. **Footer:**
   - Google, Facebook and Instagram open the right profiles in a new tab, with their icons;
   - email and phone links work;
   - the privacy link works;
   - no license line while not set.
4. **Tracking:** tapping phone and email links on any page fires `call_click` and `email_click`.
5. **Other pages:** 404 page, privacy policy, thank-you, the Projects index and one project page per service, and Resources (index and articles).

## 6. Technical and SEO
1. **SEO titles** match Kevin's table:
   - Home, Siding, Gutters, Interior, Projects and Service Areas: as in the table;
   - Roofing: stays neutral until the license is set;
   - town pages: follow the pattern.
2. Titles are under about 60 characters, and every page has a unique meta description.
3. **Canonical URLs** are absolute and correct; `/estimate/*` and `/thank-you` are noindex and left out of the sitemap.
4. **Structured data:** the JSON-LD parses; the FAQ schema questions match the visible questions; the LocalBusiness / Service schema has no invented data.
5. **Redirects:** old roofing and storm URLs, `/lp/*` and retired projects all redirect permanently, except the temporary roofing switch.
6. **robots.txt** allows crawling; the sitemap lists exactly the public pages.
7. **Accessibility:**
   - axe at WCAG 2.2 AA: 0 violations;
   - one H1 per page, with no skipped heading levels;
   - every image has alt text (decorative images use an empty alt);
   - focus is visible everywhere;
   - colour contrast at least 4.5:1.
8. **No-JavaScript:** all text is visible and the FAQs (`<details>`) still open.
9. **Reduced motion:** nothing stays hidden and nothing animates.
10. **Console:** no errors or warnings, no hydration mismatch, and no 404 or 500 on assets.
11. **Images:** each has a width and height or aspect ratio (no layout shift); the hero is preloaded; below-the-fold images are lazy.
12. **No horizontal scroll** from 320 to 1920 px, and no text overflowing a button or card.

## 7. Content consistency (what a careful client notices)
1. Each standard answer is identical everywhere its question appears.
2. CTA wording: "Request a Free Estimate" everywhere, except "Ask About Roofing" on the roofing sections while the license is pending.
3. Section headings keep the site's house style (trailing period on display headings); capitalisation is consistent.
4. The brand name is spelled the same everywhere, and phone numbers are formatted the same everywhere.
5. No claims that aren't real: no license, insurance, ratings, review counts, years in business or "Veteran".
6. No typos or double spaces, and straight and curly apostrophes aren't mixed in visible text.
