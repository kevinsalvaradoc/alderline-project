@AGENTS.md

# Required skills for all UI/UX work in this repo

Whenever you design, build, change, review or polish any UI in this repo, load and follow ALL of these skills before writing code:

- `/ui-ux-pro-max` (run its `--design-system` search and the relevant `--domain` / `--stack nextjs` / `--stack shadcn` searches)
- `/design-taste-frontend-v1`
- `/minimalist-ui`
- `/impeccable` (run its `context.mjs` setup; PRODUCT.md and DESIGN.md at the repo root are its authority)

Where the skills conflict, the client brief (`docs/Alderline_Exteriors_Developer_Brief.docx`), PRODUCT.md and DESIGN.md win, then impeccable, then the others.

# Project rules

- **Current client direction (10 Dec 2026): brief v3** `docs/brief/2026-12-10/alderline-brief-v3.docx` + mockups, plan `docs/REVISION-PLAN-2026-12-10.md`. It overrides older rules below where they conflict: serif headings + sans body; four one-page services (Roofing, Siding, Gutters, Interior Restoration, which is now advertised), no service submenus or roofing subpages; leadership named only "Kevin A." and "Jeffry V."; homepage desktop + mobile approved by Kevin before other pages.

- Package manager is **bun** (`bun add`, `bun run build`). Never npm/yarn/pnpm.
- Every page must be statically generated with full text in the HTML source.
- Content is edited in **Payload CMS** (`/admin`, Neon Postgres; `payload/`, `payload.config.ts`). `lib/content/` holds the typed defaults the CMS was seeded from; each module prefers its build-time snapshot in `lib/content/cms/*.json` (written by `scripts/pull-content.ts` in `vercel-build`, committed as `null`). Saving in /admin triggers a Vercel Deploy Hook rebuild (~2 min). Never hard-code client-editable copy inside components.
- Changing a content shape means changing all of: the type in `lib/content/types.ts`, the defaults, the matching Payload fields (same keys; see `payload/fields.ts` conventions), a migration (`bun run migrate:create <name>`, committed), then `bun run generate`. Verify on a fresh local DB: `bun run content:seed && bun run content:pull && bun scripts/verify-content.ts` must report "Round trip OK", then reset `lib/content/cms/*.json` to `null` before committing.
- Local Payload: `docker compose up -d` (Postgres on :54329), set `DATABASE_URI`/`PAYLOAD_SECRET` in `.env.local`, `NODE_ENV=production bun run payload migrate`, `NODE_ENV=production bun run content:seed`. Run migrations and seeds with `NODE_ENV=production` so dev auto-push never diverges from the committed migrations.
- Leads are saved to the Payload `leads` collection before Roofr/Resend (`lib/leads/deliver.ts`). Ad landing pages live at `/estimate/[slug]` (`app/(landing)`, noindex, no nav); old `/lp/*` URLs 308-redirect there.
- Compliance (see PRODUCT.md): no "we handle your claim" / deductible language, no fake reviews, review counts, license or insurance badges, no invented owner names or years. Windows, tuckpointing and interior repairs are not advertised anywhere unless the client confirms them (client, Oct 2026); storm restoration covers roofing, siding and gutters, residential and commercial. Never mention meeting insurance adjusters until the client confirms reviewed wording.
- Stock photos are marked `placeholder: true` in `lib/content/images.ts` (sources in `public/images/photos/SOURCES.md`) and must be replaced with the client's real project photos. Never show stock as a project.
- Reviews, credentials, warranty, projects and before/after sections are data-gated: they render only when real, verified data exists. Never fill them with examples.
- Motion: GSAP + Lenis via `components/motion/motion-root.tsx` and data attributes (`data-reveal`, `data-split`, `data-parallax`...). Hero motion is CSS-only. Everything must stay visible under reduced motion and without JS.
