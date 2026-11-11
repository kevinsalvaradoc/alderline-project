import type { NextConfig } from "next"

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
  images: {
    formats: ["image/avif", "image/webp"],
    // 85: full-screen heroes (the source photos are only ~1600px wide, so stronger
    //     compression on top of the upscale read as blurry on large screens; client, 2026-11-12)
    // 50: CTA band backgrounds under heavy dark scrims, where it doesn't show
    qualities: [50, 75, 85],
    // Full-bleed photos sit under dark scrims; 1920px is plenty even on
    // Retina and keeps decode work (and scroll hitches) down.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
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
      // Project renamed (client, 2026-11-12): it is a backyard garage, not a shed
      {
        source: "/projects/backyard-shed-re-sided-in-vinyl",
        destination: "/projects/backyard-garage-re-sided-in-vinyl",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
