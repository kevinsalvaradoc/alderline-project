import { notFound } from "next/navigation"

import { getServicePage } from "@/lib/content/services"
import { pageMetadata } from "@/lib/seo"
import { ServiceView } from "@/components/site/service-view"

const page = getServicePage("roofing")

export const metadata = page
  ? pageMetadata({ ...page.seo, path: "/roofing" })
  : {}

export default function RoofingPage() {
  if (!page) notFound()
  return <ServiceView page={page} />
}
