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
 * over the real relative positions of all ten service-area cities. Four
 * lines leave the home base: northwest (Norridge to Arlington Heights),
 * north (Niles, Glenview), northeast (Skokie) and west (Elmhurst).
 */
const stops: Stop[] = [
  { slug: "chicago-il", name: "Chicago", note: "Northwest side · home base", x: 600, y: 350, label: { dx: 0, dy: 50, anchor: "middle" } },
  { slug: "norridge-il", name: "Norridge", note: "IL 60706", x: 470, y: 350, label: { dx: 16, dy: -34, anchor: "start" } },
  { slug: "park-ridge-il", name: "Park Ridge", note: "IL 60068", x: 390, y: 270, label: { dx: -22, dy: 6, anchor: "end" } },
  { slug: "des-plaines-il", name: "Des Plaines", note: "IL 60016 · 60018", x: 310, y: 190, label: { dx: -22, dy: 6, anchor: "end" } },
  { slug: "mount-prospect-il", name: "Mount Prospect", note: "IL 60056", x: 230, y: 110, label: { dx: 0, dy: -40, anchor: "middle" } },
  { slug: "arlington-heights-il", name: "Arlington Heights", note: "IL 60004 · 60005", x: 116, y: 110, label: { dx: 0, dy: 40, anchor: "middle" } },
  { slug: "niles-il", name: "Niles", note: "IL 60714", x: 560, y: 210, label: { dx: -22, dy: 6, anchor: "end" } },
  { slug: "glenview-il", name: "Glenview", note: "IL 60025 · 60026", x: 560, y: 110, label: { dx: -22, dy: 6, anchor: "end" } },
  { slug: "skokie-il", name: "Skokie", note: "IL 60076 · 60077", x: 650, y: 170, label: { dx: 0, dy: -40, anchor: "middle" } },
  { slug: "elmhurst-il", name: "Elmhurst", note: "IL 60126", x: 230, y: 400, label: { dx: -22, dy: 6, anchor: "end" } },
]

/** The lines, as corner points from the home base outward */
const lines: { points: [number, number][]; dashed?: boolean }[] = [
  { points: [[600, 350], [470, 350], [230, 110], [116, 110]] },
  { points: [[600, 350], [600, 250], [560, 210], [560, 110]] },
  { points: [[600, 350], [650, 300], [650, 170]] },
  { points: [[470, 350], [420, 400], [230, 400]], dashed: true },
]
const linePath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")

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
          viewBox="0 0 800 440"
          role="group"
          aria-label={`Service area map: ${stops.map((s) => s.name).join(", ")}`}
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
          <rect width="800" height="440" fill="url(#plan-grid)" />
          {/* Lake Michigan as a geographic anchor */}
          <path
            d="M800 0 H736 C720 120 744 270 712 440 H800 Z"
            className="fill-night-line/40"
          />
          <text
            x="700"
            y="40"
            textAnchor="end"
            className="fill-on-night-2 text-[14px] font-semibold tracking-[0.18em] uppercase"
          >
            Schematic, not to scale
          </text>
          <text
            x="772"
            y="220"
            transform="rotate(90 772 220)"
            textAnchor="middle"
            className="fill-on-night-2 text-[11px] tracking-[0.24em] uppercase"
          >
            Lake Michigan
          </text>

          {lines.map((l) => (
            <path
              key={linePath(l.points)}
              data-map-path
              pathLength={1}
              d={linePath(l.points)}
              fill="none"
              className="stroke-brand-light"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={l.dashed ? "0.012 0.012" : undefined}
            />
          ))}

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
                  className="fill-on-night text-[24px] transition-[fill] group-hover:fill-brand-light group-focus-visible:fill-brand-light"
                  style={{ fontFamily: "var(--font-gambetta)" }}
                >
                  {s.name}
                </text>
                <text
                  x={s.x + s.label.dx}
                  y={s.y + s.label.dy + 23}
                  textAnchor={s.label.anchor}
                  className="fill-on-night-2 text-[15px]"
                >
                  {s.note}
                </text>
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={base ? 21 : 16}
                  fill="none"
                  className="stroke-brand-light opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-100"
                  strokeWidth="2"
                />
              </a>
            )
          })}
        </svg>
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
