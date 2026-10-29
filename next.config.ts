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
    // 50 is used only for photos under dark scrims (hero and CTA backgrounds)
    qualities: [50, 75],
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
    ]
  },
}

export default nextConfig
