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

/**
 * Service-area plan, drawn for night bands: fine brand routes from the home
 * base on Chicago's northwest side out to each town. The routes draw
 * themselves when scrolled into view (data-map-path, see MotionRoot).
 */
export function AreaMap({ current }: { current?: TownSlug }) {
  return (
    <div data-reveal>
      {/* Desktop and tablet: schematic plan */}
      <div className="relative hidden overflow-hidden rounded-xs border border-night-line bg-night-2/60 md:block">
        <svg
          viewBox="0 0 800 420"
          role="group"
          aria-label="Service area map: Chicago's northwest side, Norridge, Park Ridge, Des Plaines and Skokie"
          className="block h-auto w-full"
          style={{ fontFamily: "var(--font-satoshi)" }}
        >
          <defs>
            <pattern
              id="plan-grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" className="fill-night-line" />
            </pattern>
          </defs>
          <rect width="800" height="420" fill="url(#plan-grid)" />
          {/* Lake Michigan as a geographic anchor */}
          <path
            d="M800 0 H736 C720 120 744 260 712 420 H800 Z"
            className="fill-night-line/40"
          />
          <text
            x="772"
            y="210"
            transform="rotate(90 772 210)"
            textAnchor="middle"
            className="fill-on-night-2 text-[11px] tracking-[0.24em] uppercase"
          >
            Lake Michigan
          </text>

          <path
            data-map-path
            pathLength={1}
            d="M600 330 H400 L320 250 V190 L220 90"
            fill="none"
            className="stroke-brand-light"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-map-path
            pathLength={1}
            d="M600 330 V190 L520 110"
            fill="none"
            className="stroke-brand-light"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0.012 0.012"
          />

          {stops.map((s) => {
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
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={base ? 14 : 9}
                  className={cn(
                    "stroke-brand-light transition-[fill] duration-300 group-hover:fill-brand-light group-focus-visible:fill-brand-light",
                    active ? "fill-brand-light" : "fill-night"
                  )}
                  strokeWidth="1.5"
                />
                {base ? (
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r="4"
                    className="fill-brand-light"
                  />
                ) : null}
                <text
                  x={s.x + s.label.dx}
                  y={s.y + s.label.dy}
                  textAnchor={s.label.anchor}
                  className="fill-on-night text-[22px] transition-[fill] group-hover:fill-brand-light group-focus-visible:fill-brand-light"
                  style={{ fontFamily: "var(--font-gambetta)" }}
                >
                  {s.name}
                </text>
                <text
                  x={s.x + s.label.dx}
                  y={s.y + s.label.dy + 22}
                  textAnchor={s.label.anchor}
                  className="fill-on-night-2 text-[13px]"
                >
                  {s.note}
                </text>
                <rect
                  x={s.x - 34}
                  y={s.y - 34}
                  width="68"
                  height="68"
                  rx="4"
                  fill="none"
                  className="stroke-brand-light opacity-0 group-focus-visible:opacity-100"
                  strokeWidth="1.5"
                />
              </a>
            )
          })}
        </svg>
        <p className="eyebrow absolute top-5 left-6 text-[10px] text-on-night-2">
          Schematic, not to scale
        </p>
      </div>

      {/* Mobile: strip plan */}
      <ol className="relative md:hidden">
        <span
          aria-hidden
          className="absolute top-6 bottom-6 left-[8px] w-px bg-brand-light/50"
        />
        {stops.map((s) => (
          <li key={s.slug} className="relative">
            <Link
              href={`/service-areas/${s.slug}`}
              aria-current={current === s.slug ? "page" : undefined}
              className="flex min-h-16 items-center gap-5 border-b border-night-line py-3 pl-10"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 size-[17px] rounded-full border border-brand-light",
                  current === s.slug ? "bg-brand-light" : "bg-night"
                )}
              />
              <span>
                <span className="block font-display text-xl">{s.name}</span>
                <span className="block text-sm text-on-night-2">{s.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
