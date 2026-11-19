import "../globals.css"
import { SiteDocument } from "@/components/site/site-document"

// Same defaults as the public site; each landing page sets noindex itself
export { metadata, viewport } from "../(site)/layout"

/** Root layout for Google Ads landing pages: no navigation out */
export default function LandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument variant="landing">{children}</SiteDocument>
}
