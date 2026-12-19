# Alderline Exteriors: technical confirmation

Prepared for Kevin, December 2026. Every result below was checked on the live website, https://alderlineexteriors.com, after the final revisions went live.

## 1. Estimate forms

We sent one clearly labelled test request from each form on the live site, then deleted them:

| Form | Saved in Leads | Team alert email | Customer confirmation |
|---|---|---|---|
| Contact page | Yes | Delivered | Delivered |
| Roofing ad page (/estimate/roofing) | Yes | Delivered | Delivered |
| Siding ad page (/estimate/siding) | Yes | Delivered | Delivered |
| Gutters ad page (/estimate/gutters) | Yes | Delivered | Delivered |

Each request recorded the correct service and the page it came from.

Every request is saved in the website's admin dashboard (**Leads**) before any email is sent, so a request is never lost if an email is delayed. A form with missing or invalid details shows a clear message under each field and is not sent.

## 2. Emails

Both emails were confirmed as delivered in the email service's log for every test above.

- **To your team:** a notification with the customer's details, the service and the page they came from.
- **To the customer:** a confirmation email when they include an email address.

## 3. Where requests are stored

- **Admin dashboard (Leads):** every request, with its service, ZIP, roofing type, message and source (page and ad campaign).
- **Email:** a copy to your team.
- **Roofr:** not connected. To send requests to Roofr as well, we need Roofr API access or a Zapier connection on your account.

The privacy policy has been updated to describe this accurately.

## 4. Redirects

All old addresses forward permanently (308) to their new page:

| Old address | Now goes to |
|---|---|
| /roofing/roof-replacement | /roofing#shingle-roofing |
| /roofing/roof-repair | /roofing#roof-repairs |
| /roofing/flat-roofing | /roofing#flat-roofing |
| /storm-damage-restoration | the storm damage guide in Resources |
| /lp/roofing, /lp/roof-replacement | /estimate/roofing |
| /lp/siding | /estimate/siding |
| /lp/gutters | /estimate/gutters |

## 5. Indexing and sitemap

- **robots.txt** allows search engines and points to the sitemap.
- **Sitemap** (`/sitemap.xml`) lists the four service pages (Roofing, Siding, Gutters, Interior Restoration), the service areas, projects and resources. It leaves out the retired pages and the ad landing pages.
- **Ad landing pages** (`/estimate/...`) are set to noindex, so they don't compete with your main pages in Google.
- **Canonical URLs:** every page declares its own address, so Google sees one version of each page.

## 6. Tracking

- **Events built in:**
  - `generate_lead` fires only after a successful request, never on a failed or invalid one;
  - `call_click` fires when someone taps the phone number.
- **Google Analytics 4:** the code is in place, but no Measurement ID is set yet, so nothing is recorded. Send your GA4 Measurement ID (it starts with "G-") and it will be active after the next update.
- **Google Search Console:** not verified yet. Give access to your Search Console account, or we can verify the domain with a DNS record. Then we'll submit the sitemap.
- **Meta Pixel:** ready, turned on once you send your Pixel ID.

We tested these events in a browser with a test ID, so nothing was sent to a real account:
- a phone tap sends `call_click`;
- an empty form, or a request the server rejects, sends no `generate_lead`, and the visitor sees "We couldn't submit your request. Please try again or call (773) 453-4770.";
- a successful request sends `generate_lead` and opens the thank-you page.

**Spam protection:** the forms block repeated attempts from the same visitor (5 per 10 minutes) and submissions filled in faster than a person could type, with a message asking the visitor to call instead.

## 7. Admin access and ownership

- **Admin dashboard:** no user accounts exist yet. Send us the email address you'd like to use, and we'll create your administrator login; you'll set your own password with "Forgot password". Until the first account exists, the admin setup screen is open, so please let us know soon.
- **Code and hosting:** in your accounts, listed below.

| Service | Used for | Account |
|---|---|---|
| Vercel (team "Alvarado Web Operations") | Hosting, the database (Neon) and photo storage (Blob) | Yours |
| GitHub (`kevinsalvaradoc/alderline-project`) | The website code | Yours |
| Resend | Lead and confirmation emails | Yours |
| Network Solutions | The domain alderlineexteriors.com | Yours |

The website editor is at **alderlineexteriors.com/admin**. The attached editing guide explains how to manage pages, photos, leads, reviews and the license details.
