import Link from "next/link"

import { cn } from "@/lib/utils"
import type { TownSlug } from "@/lib/content/types"

type Stop = {
  slug: TownSlug
  name: string
  note: string
  x: number
  y: number
  label: { dx: number; dy: number; anchor: "start" | "middle" | "end" }
}

/*
 * Schematic, not to scale: transit-map grammar (45 and 90 degree segments)
 * over the real relative positions of each town.
 */
const stops: Stop[] = [
  {
    slug: "chicago-il",
    name: "Chicago",
    note: "Northwest side · home base",
    x: 600,
    y: 330,
    label: { dx: 0, dy: 50, anchor: "middle" },
  },
  {
    slug: "norridge-il",
    name: "Norridge",
    note: "IL 60706",
    x: 400,
    y: 330,
    label: { dx: 0, dy: 50, anchor: "middle" },
  },
  {
    slug: "park-ridge-il",
    name: "Park Ridge",
    note: "IL 60068",
    x: 320,
    y: 190,
    label: { dx: 26, dy: 6, anchor: "start" },
  },
  {
    slug: "des-plaines-il",
    name: "Des Plaines",
    note: "IL 60016 · 60018",
    x: 220,
    y: 90,
    label: { dx: -26, dy: 6, anchor: "end" },
  },
  {
    slug: "skokie-il",
    name: "Skokie",
    note: "IL 60076 · 60077",
    x: 520,
    y: 110,
    label: { dx: -26, dy: 6, anchor: "end" },
  },
]

export function AreaMap({ current }: { current?: TownSlug }) {
  return (
    <div data-reveal>
      {/* Desktop and tablet: schematic map */}
      <div className="relative hidden overflow-hidden rounded-2xl border border-line bg-surface md:block">
        <svg
          viewBox="0 0 800 420"
          role="group"
          aria-label="Service area map: Chicago's northwest side, Norridge, Park Ridge, Des Plaines and Skokie"
          className="block h-auto w-full"
          style={{ fontFamily: "var(--font-satoshi)" }}
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M40 0H0V40"
                fill="none"
                className="stroke-line"
                opacity="0.7"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="800" height="420" fill="url(#grid)" />
          {/* Lake Michigan as a geographic anchor */}
          <path
            d="M800 0 H736 C720 120 744 260 712 420 H800 Z"
            className="fill-blue-tint"
          />
          <text
            x="772"
            y="210"
            transform="rotate(90 772 210)"
            textAnchor="middle"
            className="fill-link text-[12px] font-medium tracking-[0.08em]"
          >
            Lake Michigan
          </text>

          {/* Main line: Chicago → Norridge → Park Ridge → Des Plaines */}
          <path
            className="map-path stroke-blue"
            pathLength={1}
            d="M600 330 H400 L320 250 V190 L220 90"
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Branch: Chicago → Skokie */}
          <path
            className="map-path stroke-ink"
            pathLength={1}
            d="M600 330 V190 L520 110"
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {stops.map((s, i) => {
            const base = s.slug === "chicago-il"
            const active = current === s.slug
            return (
              <a
                key={s.slug}
                href={`/service-areas/${s.slug}`}
                aria-label={`${s.name}, IL service area`}
                className="group outline-none"
              >
                <circle cx={s.x} cy={s.y} r="30" fill="transparent" />
                {base ? (
                  <rect
                    className="map-stop fill-surface stroke-ink"
                    style={{ "--i": i } as React.CSSProperties}
                    x={s.x - 18}
                    y={s.y - 11}
                    width="36"
                    height="22"
                    rx="11"
                    strokeWidth="3.5"
                  />
                ) : (
                  <circle
                    className={`map-stop stroke-ink transition-[fill] duration-200 group-hover:fill-blue group-focus-visible:fill-blue ${active ? "fill-blue" : "fill-surface"}`}
                    style={{ "--i": i } as React.CSSProperties}
                    cx={s.x}
                    cy={s.y}
                    r="9"
                    strokeWidth="3.5"
                  />
                )}
                <text
                  x={s.x + s.label.dx}
                  y={s.y + s.label.dy}
                  textAnchor={s.label.anchor}
                  className="fill-ink text-[21px] font-semibold transition-[fill] group-hover:fill-link group-focus-visible:fill-link"
                >
                  {s.name}
                </text>
                <text
                  x={s.x + s.label.dx}
                  y={s.y + s.label.dy + 22}
                  textAnchor={s.label.anchor}
                  className="fill-ink-3 text-[14px]"
                >
                  {s.note}
                </text>
                <rect
                  x={s.x - 34}
                  y={s.y - 34}
                  width="68"
                  height="68"
                  rx="10"
                  fill="none"
                  className="stroke-link opacity-0 group-focus-visible:opacity-100"
                  strokeWidth="2"
                />
              </a>
            )
          })}
        </svg>
        <p className="absolute top-4 left-5 text-xs text-ink-3">
          Schematic map, not to scale
        </p>
      </div>

      {/* Mobile: strip map */}
      <ol className="relative md:hidden">
        <span
          aria-hidden
          className="absolute top-6 bottom-6 left-[8px] w-0.5 rounded-full bg-blue/40"
        />
        {stops.map((s) => (
          <li key={s.slug} className="relative">
            <Link
              href={`/service-areas/${s.slug}`}
              aria-current={current === s.slug ? "page" : undefined}
              className="flex min-h-16 items-center gap-5 border-b border-line py-3 pl-10"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 rounded-full border-[3px] border-ink",
                  s.slug === "chicago-il" ? "h-5 w-[18px]" : "size-[18px]",
                  current === s.slug ? "bg-blue" : "bg-surface"
                )}
              />
              <span>
                <span className="block text-lg font-semibold">{s.name}</span>
                <span className="block text-sm text-ink-3">{s.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
