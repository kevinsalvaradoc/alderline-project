import type { CollectionConfig } from "payload"

import {
  CONTACT_OPTIONS,
  PROPERTY_OPTIONS,
  ROOF_OPTIONS,
  STORED_SERVICE_OPTIONS,
} from "@/lib/leads/validate"
import { adminOnly, nobody, signedIn } from "../access"

const opts = (values: readonly string[]) =>
  values.map((v) => ({ label: v, value: v }))

const deliveryStatus = {
  type: "select" as const,
  defaultValue: "skipped",
  options: [
    { label: "Sent", value: "sent" },
    { label: "Failed", value: "failed" },
    { label: "Not set up", value: "skipped" },
  ],
}

/**
 * Every estimate request from the website, saved before anything else runs
 * (lib/leads/deliver.ts). Created only by the server; staff work them here.
 */
export const Leads: CollectionConfig = {
  slug: "leads",
  labels: { singular: "Lead", plural: "Leads" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "services", "status", "phone", "createdAt"],
    listSearchableFields: ["name", "phone", "email", "address"],
    group: "Leads",
    description:
      "Estimate requests from the website, newest first. Update the status as you work each one.",
    pagination: { defaultLimit: 50 },
  },
  defaultSort: "-createdAt",
  access: {
    create: nobody,
    read: signedIn,
    update: signedIn,
    delete: adminOnly,
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "status",
          type: "select",
          required: true,
          defaultValue: "new",
          index: true,
          options: [
            { label: "New", value: "new" },
            { label: "Contacted", value: "contacted" },
            { label: "Estimate scheduled", value: "scheduled" },
            { label: "Quoted", value: "quoted" },
            { label: "Won", value: "won" },
            { label: "Lost", value: "lost" },
            { label: "Spam", value: "spam" },
          ],
        },
        {
          name: "notes",
          type: "textarea",
          admin: { description: "Internal notes. Never shown to the customer." },
        },
      ],
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Request",
          fields: [
            {
              type: "row",
              fields: [
                { name: "name", type: "text", required: true },
                { name: "phone", type: "text", required: true },
                { name: "email", type: "email" },
              ],
            },
            { name: "zip", type: "text", label: "ZIP code" },
            { name: "address", type: "text", label: "Property location (older leads)" },
            {
              type: "row",
              fields: [
                {
                  name: "services",
                  type: "select",
                  hasMany: true,
                  options: opts(STORED_SERVICE_OPTIONS),
                },
                {
                  name: "roofType",
                  type: "select",
                  options: opts(ROOF_OPTIONS),
                },
                {
                  name: "propertyType",
                  type: "select",
                  options: opts(PROPERTY_OPTIONS),
                },
                {
                  name: "contactBy",
                  label: "Prefers",
                  type: "select",
                  options: opts(CONTACT_OPTIONS),
                },
              ],
            },
            { name: "message", type: "textarea" },
          ],
        },
        {
          label: "Source",
          fields: [
            { name: "landingPage", type: "text" },
            { name: "referrer", type: "text" },
            {
              type: "row",
              fields: [
                { name: "utmSource", type: "text", label: "UTM source" },
                { name: "utmMedium", type: "text", label: "UTM medium" },
                { name: "utmCampaign", type: "text", label: "UTM campaign" },
                { name: "utmTerm", type: "text", label: "UTM term" },
                { name: "utmContent", type: "text", label: "UTM content" },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "gclid", type: "text", label: "Google click ID" },
                { name: "gbraid", type: "text" },
                { name: "wbraid", type: "text" },
              ],
            },
          ],
        },
        {
          label: "Delivery",
          description:
            "Where the website sent this lead. A failed Roofr push means the lead must be added in Roofr by hand.",
          fields: [
            {
              type: "row",
              fields: [
                { name: "roofr", label: "Roofr", ...deliveryStatus },
                { name: "alert", label: "Email alert", ...deliveryStatus },
                {
                  name: "confirmation",
                  label: "Customer confirmation",
                  ...deliveryStatus,
                },
              ],
            },
            { name: "deliveryErrors", type: "textarea", admin: { readOnly: true } },
            {
              name: "ipHash",
              type: "text",
              index: true,
              admin: {
                readOnly: true,
                description: "Anonymised visitor fingerprint, used only for spam rate limiting.",
              },
            },
          ],
        },
      ],
    },
  ],
}
