import type { Access, FieldAccess } from "payload"

type Role = "admin" | "editor"

const role = (user: unknown): Role | null =>
  user && typeof user === "object" && "role" in user
    ? ((user as { role?: Role }).role ?? null)
    : null

/** Any logged-in staff member */
export const signedIn: Access = ({ req }) => Boolean(req.user)

/** Admins only (user management, deleting leads) */
export const adminOnly: Access = ({ req }) => role(req.user) === "admin"

export const adminOnlyField: FieldAccess = ({ req }) =>
  role(req.user) === "admin"

/** Public read, e.g. site content and media */
export const anyone: Access = () => true

/** Nobody through the API or admin; only server code with overrideAccess */
export const nobody: Access = () => false
