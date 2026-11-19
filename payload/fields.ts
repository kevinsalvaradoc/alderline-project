import type { Field } from "payload"

/*
 * Field helpers. Every collection and global mirrors a type in
 * lib/content/types.ts key for key, so payload/transform.ts can convert both
 * ways by walking these definitions. Conventions the walker relies on:
 * - `paras(...)`: an array of { p } rows <-> string[] (paragraphs)
 * - `list(...)`: text hasMany <-> string[] (short items)
 * - `image(...)`: upload to media <-> ImageAsset (or an ImageKey when seeding)
 * - `custom.dataKey`: the key in the site data when it can't be a DB column name
 * - `custom.keepNull`: an empty value stays null (site settings), otherwise it is dropped
 */

type Extra = Record<string, unknown>

export const text = (name: string, extra: Extra = {}): Field =>
  ({ name, type: "text", ...extra }) as Field

export const area = (name: string, extra: Extra = {}): Field =>
  ({ name, type: "textarea", ...extra }) as Field

export const num = (name: string, extra: Extra = {}): Field =>
  ({ name, type: "number", ...extra }) as Field

export const bool = (name: string, extra: Extra = {}): Field =>
  ({ name, type: "checkbox", ...extra }) as Field

export const list = (name: string, extra: Extra = {}): Field =>
  ({ name, type: "text", hasMany: true, ...extra }) as Field

export const select = (
  name: string,
  options: readonly string[] | { label: string; value: string }[],
  extra: Extra = {}
): Field =>
  ({
    name,
    type: "select",
    options: options.map((o) =>
      typeof o === "string" ? { label: o, value: o } : o
    ),
    ...extra,
  }) as Field

export const group = (name: string, fields: Field[], extra: Extra = {}): Field =>
  ({ name, type: "group", fields, ...extra }) as Field

export const array = (name: string, fields: Field[], extra: Extra = {}): Field =>
  ({ name, type: "array", fields, ...extra }) as Field

export const image = (name: string, extra: Extra = {}): Field =>
  ({ name, type: "upload", relationTo: "media", ...extra }) as Field

export const images = (name: string, extra: Extra = {}): Field =>
  ({ name, type: "upload", relationTo: "media", hasMany: true, ...extra }) as Field

/** Paragraphs: one textarea per paragraph */
export const paras = (name: string, extra: Extra = {}): Field =>
  array(
    name,
    [area("p", { label: "Paragraph", required: true })],
    { labels: { singular: "Paragraph", plural: "Paragraphs" }, ...extra }
  )

export const points = (name: string, extra: Extra = {}): Field =>
  array(
    name,
    [text("title", { required: true }), area("text", { required: true })],
    { labels: { singular: "Point", plural: "Points" }, ...extra }
  )

export const faqs = (name = "faqs", extra: Extra = {}): Field =>
  array(
    name,
    [
      text("question", { required: true }),
      area("answer", { required: true }),
      bool("pending", {
        admin: {
          description:
            "Answer still waiting on confirmation: shown, but kept out of Google's FAQ data.",
        },
      }),
    ],
    { labels: { singular: "FAQ", plural: "FAQs" }, ...extra }
  )

/** Title and description for search results and link previews */
export const seo = (): Field =>
  group(
    "seo",
    [
      text("title", {
        required: true,
        admin: { description: "Around 50-60 characters. Shown as the Google result title." },
      }),
      area("description", {
        required: true,
        admin: { description: "Around 150 characters. Shown under the title in Google." },
      }),
    ],
    { label: "SEO" }
  )

/** A short heading + text pair, e.g. a closing call to action */
export const titleText = (name: string, extra: Extra = {}): Field =>
  group(name, [text("title"), area("text")], extra)

export const COPY_HELP =
  "Plain text. Link with {words}(/path). Anything in [square brackets] shows highlighted as a placeholder and is never published to Google."
