import type { CollectionConfig } from "payload"

import { adminOnly, adminOnlyField, signedIn } from "../access"

/**
 * Staff who can sign in to /admin. Admins manage users and can delete leads;
 * editors edit content and work leads.
 */
export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
    group: "Settings",
  },
  access: {
    read: signedIn,
    create: adminOnly,
    delete: adminOnly,
    // Everyone may update their own profile; admins anyone's
    update: ({ req, id }) =>
      Boolean(req.user) &&
      ((req.user as { role?: string }).role === "admin" || req.user?.id === id),
  },
  hooks: {
    // The very first account is always an admin, so someone can manage users
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== "create") return data
        const { totalDocs } = await req.payload.count({
          collection: "users",
          overrideAccess: true,
        })
        return totalDocs === 0 ? { ...data, role: "admin" } : data
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
      access: { update: adminOnlyField },
      admin: {
        description:
          "Admins can manage users and delete leads. Editors edit the website and work leads.",
      },
    },
  ],
}
