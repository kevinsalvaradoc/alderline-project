import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getServicePage, roofingChildren } from "@/lib/content/services"
import { pageMetadata } from "@/lib/seo"
import { ServiceView } from "@/components/site/service-view"

export const dynamicParams = false

export function generateStaticParams() {
  return roofingChildren.map((c) => ({ slug: c.path.split("/")[1] }))
}

export async function generateMetadata({
  params,
}: PageProps<"/roofing/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const page = getServicePage(`roofing/${slug}`)
  return page ? pageMetadata({ ...page.seo, path: `/${page.path}` }) : {}
}

export default async function RoofingSubPage({
  params,
}: PageProps<"/roofing/[slug]">) {
  const { slug } = await params
  const page = getServicePage(`roofing/${slug}`)
  if (!page) notFound()
  return <ServiceView page={page} />
}
