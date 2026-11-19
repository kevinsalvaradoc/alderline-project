# CMS snapshot

Each JSON file here is the Payload content for one module in `lib/content/`,
written by `scripts/pull-content.ts` during the Vercel build (`vercel-build`).
`null` means "use the defaults in the module", which is what the repo commits
and what local development uses unless you run `bun run content:pull`.

Do not edit these files by hand; edit the content in /admin.
