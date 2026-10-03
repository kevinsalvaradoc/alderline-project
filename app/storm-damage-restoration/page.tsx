import { notFound } from "next/navigation"

import { getServicePage } from "@/lib/content/services"
import { pageMetadata } from "@/lib/seo"
import { ServiceView } from "@/components/site/service-view"

const page = getServicePage("storm-damage-restoration")

export const metadata = page
  ? pageMetadata({ ...page.seo, path: "/storm-damage-restoration" })
  : {}

export default function StormDamageRestorationPage() {
  if (!page) notFound()
  return <ServiceView page={page} />
}
