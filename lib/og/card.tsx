import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"

/**
 * Branded social preview: deep navy, logo-blue rule, serif title, reverse
 * logo. Generated at build time for each route that exports it.
 */
export async function ogImage({
  eyebrow,
  title,
}: {
  eyebrow: string
  title: string
}) {
  const [serif, sans, logo] = await Promise.all([
    readFile(join(process.cwd(), "lib/og/gambetta.ttf")),
    readFile(join(process.cwd(), "lib/og/satoshi.ttf")),
    readFile(join(process.cwd(), "public/brand/alderline-logo-reverse.png")),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background:
          "radial-gradient(circle at 85% 15%, #133566 0%, #08132a 55%)",
        color: "#eef3fb",
        fontFamily: "Satoshi",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" height={86} width={161} />
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 5,
            color: "#6fb1ff",
          }}
        >
          CHICAGO &amp; SUBURBS
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 22,
            letterSpacing: 5,
            color: "#6fb1ff",
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 48, height: 2, background: "#2880f8" }} />
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: "Gambetta",
            fontSize: title.length > 48 ? 64 : 78,
            lineHeight: 1.05,
            letterSpacing: -1,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          color: "#aab6cc",
        }}
      >
        <div style={{ display: "flex" }}>
          Roofing · Siding · Gutters · Storm Restoration
        </div>
        <div style={{ display: "flex", color: "#eef3fb" }}>(773) 453-4770</div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Gambetta", data: serif, weight: 400, style: "normal" },
        { name: "Satoshi", data: sans, weight: 500, style: "normal" },
      ],
    }
  )
}
