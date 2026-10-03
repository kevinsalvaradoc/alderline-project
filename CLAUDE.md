@AGENTS.md

# Required skills for all UI/UX work in this repo

Whenever you design, build, change, review or polish any UI in this repo, load and follow ALL of these skills before writing code:

- `/ui-ux-pro-max` (run its `--design-system` search and the relevant `--domain` / `--stack nextjs` / `--stack shadcn` searches)
- `/design-taste-frontend-v1`
- `/minimalist-ui`
- `/impeccable` (run its `context.mjs` setup; PRODUCT.md and DESIGN.md at the repo root are its authority)

Where the skills conflict, the client brief (`docs/Alderline_Exteriors_Developer_Brief.docx`), PRODUCT.md and DESIGN.md win, then impeccable, then the others.

# Project rules

- Package manager is **bun** (`bun add`, `bun run build`). Never npm/yarn/pnpm.
- Every page must be statically generated with full text in the HTML source.
- Content lives in `lib/content/` (typed, shaped like the future Sanity schema). Never hard-code client-editable copy inside components.
- Compliance (see PRODUCT.md): no "we handle your claim" / deductible language, no fake reviews, review counts, license or insurance badges, no invented owner names or years. Windows, tuckpointing and interior restoration appear only inside Storm Damage & Restoration.
- Placeholder photos are marked `placeholder: true` in `lib/content/images.ts` and must be replaced with the client's real project photos.
