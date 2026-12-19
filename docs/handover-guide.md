# Alderline website: editing guide

This guide covers everything you can do yourself on the website, without a developer.

## Signing in

Go to **alderlineexteriors.com/admin** and sign in with your email and password.

- Forgot your password? Use **Forgot password** on the sign-in screen. A reset link arrives by email.
- The dashboard opens with shortcuts to the things you'll use most.

**Important:** after you click **Save**, the change appears on the live website in **about two minutes**. Saves made close together are published together.

## Estimate requests (Leads)

Every request from the website's forms is saved in **Leads**, newest first. It's also emailed to the business inbox.

1. Open **Leads** and click a name.
2. Set the **Status** as you work the lead: New, Contacted, Estimate scheduled, Quoted, Won, Lost or Spam.
3. Add **Notes** for your team. Customers never see these.
4. The **Source** tab shows how the customer found you: the page they landed on, the Google Ads campaign and so on.
5. The **Delivery** tab shows where the website sent the lead. Roofr shows *Not set up* until Roofr is connected; if it ever says *Failed*, add that lead to Roofr by hand.

To download leads as a spreadsheet, open **Leads**, click the **⋮** menu next to **Filters** and choose **Export** (CSV).

## Editing pages

| To change | Open |
|---|---|
| Phone, email, hours, license number, warranty, social links | **Site settings** |
| Home page headline, sections and buttons | **Home page** |
| About page, team members and bios | **About page** |
| Contact page, thank-you page, confirmation email | **Contact page** |
| A service page (Roofing, Siding, Gutters, Interior Restoration) | **Service pages** |
| A town page | **Town pages** |
| Guides (articles) | **Guides** |
| Ad landing pages (/estimate/roofing, /estimate/siding, /estimate/gutters) | **Ads landing pages** |

### Writing tips

- **Links:** write `{the words}(/page-address)`, for example `{roof repairs}(/roofing#roof-repairs)`. A `#` jumps to a section of a page.
- **Placeholders:** text in `[square brackets]` shows highlighted on the site. It's a reminder that something still needs real information, and Google never sees it.
- Each page has an **SEO** title and description. These are what people see in Google results.

## Service pages (one page per service)

Roofing, Siding, Gutters and Interior Restoration each live on one page. Every page has a hero, the trust strip, quick links, its sections, recent projects (yours only), questions and a closing call to action.

- **Sections:** each section has a heading, paragraphs, a checklist (title and one line each) and an optional photo.
  - A section with an **Anchor** (for example `shingle-roofing`) gets a quick link at the top of the page. It can also be linked as `/roofing#shingle-roofing`.
  - Don't change an anchor that's already in use: old links and the redirects from the retired roofing pages point to it.
- **Roof type** (Roofing only): the section's estimate button pre-selects this roof type on the form. Use "Roof Replacement", "Roof Repair" or "Flat Roofing".
- The old pages (Roof Replacement, Roof Repair, Flat Roofing and Storm Damage) forward automatically to the matching Roofing section or the storm guide.

## Photos

- All photos live in **Photos**. Upload new ones there or straight from any photo field.
- Every photo needs a **Description (alt text)** that says only what's visible. Don't name a town or date you can't confirm.
- **Photo library** holds the photos the page layouts use, such as the home page photo and the service photos, one slot per place so no page repeats a photo. Some are licensed stock (marked **Stock placeholder**). Replace them with your own photos when you can, using a different photo for each slot.
- Stock photos are never shown as projects.

## Adding a project

1. **Projects > Create new.**
2. Fill in the title, the service and a short summary.
3. Add the **cover** photo and the **scope** (what was done, one item per line).
4. Optional, but only when you're sure of it: **town**, **completed** (month and year), **time on site**, **challenges**.
5. For before-and-after photos, add a **Before/after pair**. Take both photos from the same spot.
6. Tick **Featured** to show the project on the home page.
7. Save. The project gets its own page and appears on the matching service and town pages automatically.

## Adding a town page

1. **Town pages > Create new.**
2. **Slug** is the page address, for example `glenview-il`: lowercase, with hyphens.
3. Fill in the local notes. **Check every permit or local rule with the village or city first.**
4. Add the slugs of nearby towns under **Nearby**.

## Publishing reviews

1. **Reviews > Create new.**
2. Copy the review **word for word** from Google (or a signed note from the customer), with their permission.
3. Tick **Published** and save.

The first published review switches on the reviews sections on the home page, the About page and the matching town pages. Never edit, combine or invent a review.

**Google review buttons:** in **Site settings**, add your **Google reviews page** link (shows "Read Google Reviews") and your **Google write-a-review link** (shows "Leave a Review"; in your Google Business Profile, use "Ask for reviews" to copy it). The home page shows the customer reviews section, after Recent Work, as soon as there is a published review or one of these links.

## License, insurance and warranty

In **Site settings > License & credentials**:

- **Roofing license number** and **registered licensee name**: leave them empty until the official license is issued. Once the number is saved, every page footer, the About page and the roofing ad pages show "Illinois roofing contractor: [licensee] | License No. [number]". Nothing shows while the number is empty. Illinois law requires the roofing license number on advertising.
- **Insurance**, **certifications**, **manufacturers** and **warranty**: only enter what you have in writing. Each one appears on the site once it's filled in.

## Team members

**About page > Team > Members.** Add a name, a role, a short bio in their own words, and a photo if you have one. In every public mention, including photo descriptions, use **Kevin A.** and **Jeffry V.** Use the full legal licensee name only where the license requires it.

## Users

Admins can add people under **Users**.

- **Admin:** can manage users and delete leads.
- **Editor:** edits the website and works leads.

## What not to publish

To keep the site accurate and compliant:

- No "Licensed & Insured" claim, badges or review counts until they're true.
- No "we handle your insurance claim" wording, and nothing about covering deductibles.
- Don't advertise services you don't offer.
- Interior Restoration is a supporting service: no remodeling, water extraction, mold remediation or hazardous-material work, and no promises about insurance coverage.
- Keep the warranty wording as written in the brief. Don't add durations unless they're in your agreement.

## Accounts

All accounts are in Alderline's name.

| Service | What it does |
|---|---|
| Vercel | Hosts the website (also holds the database and photo storage) |
| Neon (through Vercel) | The database for website content and leads |
| Vercel Blob (through Vercel) | Photo storage |
| GitHub | The website's code |
| Resend | Sends lead alerts and confirmation emails |
| Roofr | Your CRM; leads are sent here automatically |
| Google Analytics 4 | Website visitors and conversions |
| Google Search Console | How the site appears in Google |
| Google Ads | Advertising and conversion tracking |
| Network Solutions | The domain name (alderlineexteriors.com) |

## Monthly check (about 15 minutes)

- Send one test request from the website and confirm it appears in **Leads**, the inbox and Roofr.
- Check Google Search Console for errors.
- Replace any stock photos you now have real ones for.
- Ask your developer to apply software updates (the website editor and framework).
