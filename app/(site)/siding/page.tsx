import { notFound } from "next/navigation"

import { getServicePage } from "@/lib/content/services"
import { pageMetadata } from "@/lib/seo"
import { ServiceView } from "@/components/site/service-view"

const page = getServicePage("siding")

export const metadata = page
  ? pageMetadata({ ...page.seo, path: "/siding" })
  : {}

export default function SidingPage() {
  if (!page) notFound()
  return <ServiceView page={page} />
}
