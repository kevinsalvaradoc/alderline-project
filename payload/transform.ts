import type { Field } from "payload"

/*
 * Two-way conversion between the site's content shapes (lib/content/types.ts)
 * and Payload documents, driven by the field definitions themselves, so the
 * seed (site data -> Payload) and the build-time pull (Payload -> site data)
 * can never drift apart. See payload/fields.ts for the conventions.
 */

export type Asset = {
  src: string
  alt: string
  width: number
  height: number
  placeholder?: boolean
}

type AnyField = Field & {
  name?: string
  type: string
  fields?: Field[]
  tabs?: { name?: string; fields: Field[] }[]
  blocks?: { slug: string; fields: Field[] }[]
  hasMany?: boolean
  custom?: { dataKey?: string; keepNull?: boolean }
}

type Data = Record<string, unknown>

/*
 * Payload sanitizes configs in place when it starts: it adds an `id` field to
 * every array and block, and timestamps / `_order` to collections. Those are
 * system fields, not content, so the walker ignores them.
 */
const SYSTEM = new Set(["id", "createdAt", "updatedAt", "blockName", "blockType"])
const isSystem = (f: AnyField) =>
  !!f.name && (SYSTEM.has(f.name) || f.name.startsWith("_"))
const contentFields = (fields: Field[] = []) =>
  (fields as AnyField[]).filter((f) => !isSystem(f))

const isParas = (f: AnyField) => {
  if (f.type !== "array") return false
  const own = contentFields(f.fields)
  return own.length === 1 && own[0].name === "p"
}

const dataKey = (f: AnyField) => f.custom?.dataKey ?? f.name!

/** Presentational containers whose fields sit at the parent's level */
const childrenOf = (f: AnyField): Field[] | null => {
  if (f.type === "row" || f.type === "collapsible") return f.fields ?? []
  if (f.type === "tabs") return (f.tabs ?? []).flatMap((t) => t.fields)
  return null
}

/** Nothing filled in: blank values, empty lists, or groups of only those */
const isEmpty = (v: unknown): boolean =>
  v === undefined ||
  v === null ||
  v === "" ||
  (Array.isArray(v) && v.length === 0) ||
  (typeof v === "object" &&
    !Array.isArray(v) &&
    Object.values(v as Data).every(isEmpty))

/**
 * Files served by the site itself (local uploads) become site-relative paths,
 * so next/image treats them as local. Vercel Blob URLs stay absolute.
 */
function relativeToSite(url: string) {
  try {
    const u = new URL(url)
    const site = process.env.NEXT_PUBLIC_SITE_URL
    if (u.pathname.startsWith("/api/media/") && (!site || new URL(site).origin === u.origin)) {
      return u.pathname + u.search
    }
  } catch {
    // Already relative
  }
  return url
}

export function mediaToAsset(doc: unknown): Asset | undefined {
  if (!doc || typeof doc !== "object") return undefined
  const m = doc as Data
  if (typeof m.url !== "string") return undefined
  return {
    src: relativeToSite(m.url),
    alt: String(m.alt ?? ""),
    width: Number(m.width ?? 0),
    height: Number(m.height ?? 0),
    ...(m.placeholder ? { placeholder: true } : {}),
  }
}

/* --------------------------------------------------- Payload -> site data */

export function fromCms(fields: Field[], doc: Data | null | undefined): Data {
  const out: Data = {}
  if (!doc) return out
  for (const f of contentFields(fields)) {
    const nested = childrenOf(f)
    if (nested) {
      Object.assign(out, fromCms(nested, doc))
      continue
    }
    if (!f.name) continue
    const key = dataKey(f)
    const v = doc[f.name]
    if (v === null || v === undefined || v === "") {
      if (f.custom?.keepNull) out[key] = null
      continue
    }
    switch (f.type) {
      case "group": {
        const g = fromCms(f.fields ?? [], v as Data)
        // An optional section with nothing filled in is left out entirely
        if (!isEmpty(g)) out[key] = g
        break
      }
      case "array":
        out[key] = isParas(f)
          ? (v as Data[]).map((r) => String(r.p ?? ""))
          : (v as Data[]).map((r) => fromCms(f.fields ?? [], r))
        break
      case "blocks":
        out[key] = (v as Data[]).map((b) => {
          const block = f.blocks?.find((x) => x.slug === b.blockType)
          return { type: b.blockType, ...fromCms(block?.fields ?? [], b) }
        })
        break
      case "upload":
        if (f.hasMany) {
          out[key] = (v as unknown[]).map(mediaToAsset).filter(Boolean)
        } else {
          const a = mediaToAsset(v)
          if (a) out[key] = a
        }
        break
      default:
        out[key] = v
    }
  }
  return out
}

/* --------------------------------------------------- site data -> Payload */

/** Resolves an image (an ImageKey or an Asset) to a media document id */
export type MediaResolver = (ref: unknown) => Promise<number | string | null>

export async function toCms(
  fields: Field[],
  data: Data | null | undefined,
  media: MediaResolver
): Promise<Data> {
  const out: Data = {}
  if (!data) return out
  for (const f of contentFields(fields)) {
    const nested = childrenOf(f)
    if (nested) {
      Object.assign(out, await toCms(nested, data, media))
      continue
    }
    if (!f.name) continue
    const v = data[dataKey(f)]
    if (v === undefined) continue
    if (v === null) {
      out[f.name] = null
      continue
    }
    switch (f.type) {
      case "group":
        out[f.name] = await toCms(f.fields ?? [], v as Data, media)
        break
      case "array":
        out[f.name] = isParas(f)
          ? (v as string[]).map((p) => ({ p }))
          : await Promise.all(
              (v as Data[]).map((r) => toCms(f.fields ?? [], r, media))
            )
        break
      case "blocks":
        out[f.name] = await Promise.all(
          (v as Data[]).map(async ({ type, ...rest }) => {
            const block = f.blocks?.find((x) => x.slug === type)
            return {
              blockType: type,
              ...(await toCms(block?.fields ?? [], rest, media)),
            }
          })
        )
        break
      case "upload":
        if (f.hasMany) {
          const ids = await Promise.all((v as unknown[]).map(media))
          out[f.name] = ids.filter((x) => x !== null)
        } else {
          out[f.name] = await media(v)
        }
        break
      default:
        // Text hasMany (string lists) and plain values pass through
        out[f.name] = Array.isArray(v) ? [...v] : v
    }
  }
  return out
}
