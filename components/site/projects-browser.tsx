"use client"

import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import { Flip } from "gsap/Flip"

import { cn } from "@/lib/utils"
import type { Project } from "@/lib/content/types"
import { ProjectCard } from "./project-grid"

type Option = { value: string; label: string }

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: Option[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="eyebrow mb-3 w-full text-[11px] text-ink-3">
        {label}
      </legend>
      {[{ value: "all", label: "All" }, ...options].map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "h-10 rounded-xs border px-4 text-sm font-medium transition-colors duration-300",
            value === o.value
              ? "border-night bg-night text-on-night dark:border-action dark:bg-action dark:text-on-action"
              : "border-line-strong text-ink-2 hover:border-ink hover:text-ink"
          )}
        >
          {o.label}
        </button>
      ))}
    </fieldset>
  )
}

/**
 * Filter projects by service and town (brief section 3, item 10). Cards stay
 * mounted and are hidden instead of removed, so GSAP Flip can animate the
 * grid rearranging: survivors glide to their new cells, others fade out.
 */
export function ProjectsBrowser({
  projects,
  services,
  towns,
}: {
  projects: Project[]
  services: Option[]
  towns: Option[]
}) {
  const [service, setService] = useState("all")
  const [town, setTown] = useState("all")
  const grid = useRef<HTMLUListElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)

  const visible = (p: Project) =>
    (service === "all" || p.service === service) &&
    (town === "all" || p.town === town)
  const count = projects.filter(visible).length

  const change = (apply: () => void) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (grid.current && !reduce) {
      gsap.registerPlugin(Flip)
      flipState.current = Flip.getState(grid.current.children)
    }
    apply()
  }

  useLayoutEffect(() => {
    const state = flipState.current
    if (!state || !grid.current) return
    flipState.current = null
    Flip.from(state, {
      targets: grid.current.children,
      duration: 0.9,
      ease: "expo.out",
      absolute: true,
      scale: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.7, ease: "expo.out" }
        ),
      onLeave: (els) =>
        gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.4 }),
    })
  }, [service, town])

  return (
    <div>
      <div className="grid gap-8 border-y border-line py-8 md:grid-cols-2">
        <FilterRow
          label="Service"
          options={services}
          value={service}
          onChange={(v) => change(() => setService(v))}
        />
        {towns.length > 1 ? (
          <FilterRow
            label="Town"
            options={towns}
            value={town}
            onChange={(v) => change(() => setTown(v))}
          />
        ) : null}
      </div>
      <p className="mt-6 text-sm text-ink-3" aria-live="polite">
        {count} {count === 1 ? "project" : "projects"}
      </p>
      <ul
        ref={grid}
        className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((p) => (
          <li key={p.slug} hidden={!visible(p)}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
      {count === 0 ? (
        <div className="mt-4 border border-dashed border-line-strong p-12 text-center">
          <p className="font-display text-2xl">
            No projects match those filters yet.
          </p>
          <button
            type="button"
            onClick={() =>
              change(() => {
                setService("all")
                setTown("all")
              })
            }
            className="mt-4 text-[15px] font-medium underline decoration-brand underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      ) : null}
    </div>
  )
}
