import path from "node:path"
import { fileURLToPath } from "node:url"

import { postgresAdapter } from "@payloadcms/db-postgres"
import { resendAdapter } from "@payloadcms/email-resend"
import { lexicalEditor } from "@payloadcms/richtext-lexical"
import { buildConfig } from "payload"
import sharp from "sharp"

import { importExportPlugin } from "@payloadcms/plugin-import-export"
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob"

import {
  Articles,
  LandingPages,
  Projects,
  Reviews,
  Services,
  Towns,
} from "./payload/collections/content"
import { Leads } from "./payload/collections/leads"
import { Media } from "./payload/collections/media"
import { Users } from "./payload/collections/users"
import { globals } from "./payload/globals"

const dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * Payload CMS: the client's editor at /admin. Content and leads live in the
 * client's Neon Postgres database: DATABASE_URI, or DATABASE_URL as set by the
 * Neon Vercel integration (including its per-preview branches). See
 * docs/scope-implementation-plan.md, section G.
 */
export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, ""),
  secret: process.env.PAYLOAD_SECRET ?? "",
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: " | Alderline Admin",
      icons: [{ rel: "icon", type: "image/png", url: "/icon.png" }],
    },
    components: {
      graphics: {
        Logo: "/payload/admin/graphics#Logo",
        Icon: "/payload/admin/graphics#Icon",
      },
      beforeDashboard: ["/payload/admin/welcome#Welcome"],
    },
    importMap: { baseDir: dirname },
  },
  // Leads first: it's what staff open most
  collections: [Leads, Services, Towns, Projects, Reviews, Articles, Media, LandingPages, Users],
  globals,
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || process.env.DATABASE_URL || "" },
    migrationDir: path.resolve(dirname, "payload/migrations"),
    // Dev pushes schema changes automatically; production runs committed migrations
    push: process.env.NODE_ENV !== "production",
  }),
  // Password resets and admin invites. Without a key, Payload logs emails to the console.
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          defaultFromAddress:
            process.env.RESEND_FROM_ADDRESS ?? "leads@alderlineexteriors.com",
          defaultFromName: "Alderline Admin",
          apiKey: process.env.RESEND_API_KEY,
        }),
      }
    : {}),
  plugins: [
    // CSV/JSON export of leads from the Leads list (export only, no import)
    importExportPlugin({
      // Download-only CSV: runs at once (Vercel runs no job queue) and never
      // stores a file of customer details (Blob is public, Vercel has no disk)
      collections: [
        {
          slug: "leads",
          export: { disableJobsQueue: true, disableSave: true, format: "csv" },
          import: false,
        },
      ],
    }),
    // Photos live in Vercel Blob in production; locally they go to ./media
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Same media schema with or without the token, so migrations created
      // locally match production (otherwise media._objectKey is missing there)
      alwaysInsertFields: true,
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN ?? "",
    }),
  ],
  graphQL: { disable: true },
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  telemetry: false,
})
