#!/usr/bin/env sh
# Vercel build (package.json "vercel-build"). With a database: apply Payload
# migrations, pull the content snapshot, build. Without one (before Neon is
# connected): build from the defaults in lib/content/.
set -e
# The Neon Vercel integration sets DATABASE_URL (a branch of its own on each
# preview deploy); Payload reads DATABASE_URI first, then DATABASE_URL.
export DATABASE_URI="${DATABASE_URI:-$DATABASE_URL}"
if [ -n "$DATABASE_URI" ]; then
  payload migrate
  payload run scripts/pull-content.ts
else
  echo "[build] No DATABASE_URI or DATABASE_URL: skipping migrations and building from lib/content defaults"
fi
next build
