import type { CollectionConfig } from "payload"

import { anyone, signedIn } from "../access"
import { publishOnChange, publishOnDelete } from "../hooks/publish"

/**
 * Photos used across the site. Stored in Vercel Blob in production (see
 * payload.config.ts) and served through next/image as AVIF/WebP.
 */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo", plural: "Photos" },
  admin: {
    group: "Website",
    useAsTitle: "alt",
    defaultColumns: ["filename", "alt", "placeholder", "updatedAt"],
    description:
      "Every photo on the site. Replace stock photos (marked Stock placeholder) with real project photos.",
  },
  access: {
    read: anyone,
    create: signedIn,
    update: signedIn,
    delete: signedIn,
  },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    focalPoint: true,
  },
  hooks: { afterChange: [publishOnChange], afterDelete: [publishOnDelete] },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Description (alt text)",
      admin: {
        description:
          "Describe only what is visible, for people using screen readers and for Google. Never name a town or date you can't confirm.",
      },
    },
    {
      name: "placeholder",
      type: "checkbox",
      label: "Stock placeholder",
      admin: {
        description:
          "Licensed stock photo, not Alderline's work. It is never shown as a project.",
      },
    },
  ],
}
