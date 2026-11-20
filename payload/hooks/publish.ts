import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload"
import { after } from "next/server"

/*
 * Publishing (client decision, Nov 2026): the site is fully static, built from
 * a snapshot of Payload content (scripts/pull-content.ts). Saving content
 * calls a Vercel Deploy Hook, which rebuilds the site; changes are live in
 * about two minutes. Saves made within a few seconds of each other share one
 * build. Seeding and scripts pass context.skipPublish.
 */
let latest = 0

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
  const ticket = ++latest
  // The short delay only merges rapid consecutive saves into one build
  const run = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    if (ticket === latest) await triggerBuild(reason)
  }
  // after() keeps the serverless function alive until the rebuild request is
  // sent; a bare timer can be frozen with the function once the save responds.
  // Outside a request (scripts), fall back to a plain promise.
  try {
    after(run)
  } catch {
    void run()
  }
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
