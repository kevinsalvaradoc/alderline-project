# Alderline Exteriors website

Next.js 16 (App Router), Tailwind v4, shadcn, bun. Every page is statically generated.

```bash
bun install
bun dev            # http://localhost:3000
bun run build && bun run start
bun run lint && bun run typecheck
```

Copy `.env.example` to `.env.local` and fill in keys as the client's accounts are created.

## Where things live

| What | Where |
|---|---|
| All copy (edited in Payload at /admin; typed defaults here) | `lib/content/` (`site.ts`, `home.ts`, `services.ts`, `towns.ts`, `pages.ts`, `projects.ts`, `reviews.ts`) |
| Placeholder photos (replace with client photos) | `lib/content/images.ts`, `public/images/placeholder/` (`SOURCES.md`) |
| Logo files | `public/brand/` (client originals + derived transparent and reverse versions) |
| Design tokens and motion | `app/globals.css` |
| UI components | `components/site/` |
| Lead form handler | `app/api/estimate/route.ts`, `lib/leads/` |
| Schema / SEO | `lib/schema.ts`, `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` |
| Product truth and design system | `PRODUCT.md`, `DESIGN.md` |

## Placeholders

Text in `[square brackets]` is waiting on the client. It renders highlighted on the preview and is kept out of meta tags and FAQ schema. Search the repo for `[` in `lib/content/` to find them all: license number, hours, warranty terms, owner story, siding materials, flat roof systems, free-estimate and timeline answers.

## Before go-live

- License number in `lib/content/site.ts` (`licenseNumber`), required in the footer by 225 ILCS 335/5
- Replace every `placeholder: true` image with real project photos
- Confirm whether the street address is public (`site.address.public`)
- Set Roofr, Resend and GA4 env vars; test a lead end to end
- Fact-check town pages: unverified claims are listed in comments at the top of each town in `lib/content/towns.ts`
