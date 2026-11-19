import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload"

/*
 * Publishing (client decision, Nov 2026): the site is fully static, built from
 * a snapshot of Payload content (scripts/pull-content.ts). Saving content
 * calls a Vercel Deploy Hook, which rebuilds the site; changes are live in
 * about two minutes. Saves made within a few seconds of each other share one
 * build. Seeding and scripts pass context.skipPublish.
 */
let timer: ReturnType<typeof setTimeout> | null = null

async function triggerBuild(reason: string) {
  const url = process.env.VERCEL_DEPLOY_HOOK_URL
  if (!url) {
    console.info(`[publish] ${reason}: no VERCEL_DEPLOY_HOOK_URL, skipping rebuild`)
    return
  }
  try {
    const res = await fetch(url, { method: "POST", signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`Deploy hook responded ${res.status}`)
    console.info(`[publish] Rebuild requested (${reason})`)
  } catch (err) {
    console.error("[publish] Could not request a rebuild:", err)
  }
}

function schedule(reason: string, skip: unknown) {
  if (skip) return
  if (timer) clearTimeout(timer)
  // The short delay only merges rapid consecutive saves into one build
  timer = setTimeout(() => {
    timer = null
    void triggerBuild(reason)
  }, 1500)
}

export const publishOnChange: CollectionAfterChangeHook = ({ collection, context }) => {
  schedule(`${collection.slug} changed`, context.skipPublish)
}

export const publishOnDelete: CollectionAfterDeleteHook = ({ collection, context }) => {
  schedule(`${collection.slug} deleted`, context.skipPublish)
}

export const publishGlobal: GlobalAfterChangeHook = ({ global, context }) => {
  schedule(`${global.slug} changed`, context.skipPublish)
}

/** Shown on every content screen so editors know when changes appear */
export const PUBLISH_NOTE =
  "Saved changes go live on the website in about two minutes."
