import { notFound } from "next/navigation"

import { getServicePage } from "@/lib/content/services"
import { pageMetadata } from "@/lib/seo"
import { ServiceView } from "@/components/site/service-view"

const page = getServicePage("gutters")

export const metadata = page
  ? pageMetadata({ ...page.seo, path: "/gutters" })
  : {}

export default function GuttersPage() {
  if (!page) notFound()
  return <ServiceView page={page} />
}
