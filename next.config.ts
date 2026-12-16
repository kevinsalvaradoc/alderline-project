import type { NextConfig } from "next"
import { withPayload } from "@payloadcms/next/withPayload"

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
]

const nextConfig: NextConfig = {
  experimental: {
    // Two root layouts ((site) and (payload)) need a global 404 document
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // 85: full-screen heroes (the source photos are only ~1600px wide, so stronger
    //     compression on top of the upscale read as blurry on large screens; client, 2026-11-12)
    // 50: CTA band backgrounds under heavy dark scrims, where it doesn't show
    // 65: hero photos on phones (components/site/hero-image.tsx)
    qualities: [50, 65, 75, 85],
    // Full-bleed photos sit under dark scrims; 1920px is plenty even on
    // Retina and keeps decode work (and scroll hitches) down.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    // Photos uploaded in /admin are stored in Vercel Blob
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
  async redirects() {
    // www to the bare domain (also set the same in Vercel's domain settings)
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.alderlineexteriors.com" }],
        destination: "https://alderlineexteriors.com/:path*",
        permanent: true,
      },
      // Brief v2: ad landing pages moved from /lp/ to /estimate/ (query strings, so UTMs, carry over)
      { source: "/lp/roof-replacement", destination: "/estimate/roofing", permanent: true },
      { source: "/lp/:slug", destination: "/estimate/:slug", permanent: true },
      // Brief v3: one /roofing page. Retired sub-pages land on their section
      // (the fragment must be in the destination for the browser to keep it).
      { source: "/roofing/roof-replacement", destination: "/roofing#shingle-roofing", permanent: true },
      { source: "/roofing/roof-repair", destination: "/roofing#roof-repairs", permanent: true },
      { source: "/roofing/flat-roofing", destination: "/roofing#flat-roofing", permanent: true },
      // Brief v3: the storm page left navigation; its closest content is the storm guide
      {
        source: "/storm-damage-restoration",
        destination: "/resources/what-to-do-after-hail-or-wind-damage",
        permanent: true,
      },
      // Project renamed (client, 2026-11-12): it is a backyard garage, not a shed
      {
        source: "/projects/backyard-shed-re-sided-in-vinyl",
        destination: "/projects/backyard-garage-re-sided-in-vinyl",
        permanent: true,
      },
    ]
  },
}

export default withPayload(nextConfig)
