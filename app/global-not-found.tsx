import type { Metadata } from "next"

import "./globals.css"
import { NotFoundView } from "@/components/site/not-found-view"
import { SiteDocument } from "@/components/site/site-document"
import { site } from "@/lib/content/site"

/*
 * The app has two root layouts, (site) and (payload), so unmatched URLs need
 * their own document. It renders the full public site shell.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Page Not Found | Alderline Exteriors",
  robots: { index: false, follow: true },
}

export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <NotFoundView />
    </SiteDocument>
  )
}
