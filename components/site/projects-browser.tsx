"use client"

import { useMemo, useState } from "react"

import { cn } from "@/lib/utils"
import type { Project } from "@/lib/content/types"
import { ProjectGrid } from "./project-grid"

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
      <legend className="mb-2 w-full text-sm font-medium text-ink-3">
        {label}
      </legend>
      {[{ value: "all", label: "All" }, ...options].map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "h-10 rounded-md border px-3.5 text-sm font-medium transition-colors",
            value === o.value
              ? "border-ink bg-ink text-ground"
              : "border-line-strong bg-surface text-ink-2 hover:border-ink hover:text-ink"
          )}
        >
          {o.label}
        </button>
      ))}
    </fieldset>
  )
}

/** Filter projects by service and town (brief section 3, item 10) */
export function ProjectsBrowser({
  projects,
  services,
  towns,
  empty,
}: {
  projects: Project[]
  services: Option[]
  towns: Option[]
  empty: React.ReactNode
}) {
  const [service, setService] = useState("all")
  const [town, setTown] = useState("all")

  const shown = useMemo(
    () =>
      projects.filter(
        (p) =>
          (service === "all" || p.service === service) &&
          (town === "all" || p.town === town)
      ),
    [projects, service, town]
  )

  if (projects.length === 0) return <>{empty}</>

  return (
    <div>
      <div className="grid gap-6 border-y border-line py-6 md:grid-cols-2">
        <FilterRow
          label="Service"
          options={services}
          value={service}
          onChange={setService}
        />
        <FilterRow
          label="Town"
          options={towns}
          value={town}
          onChange={setTown}
        />
      </div>
      <p className="mt-6 text-sm text-ink-3" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      {shown.length > 0 ? (
        <ProjectGrid projects={shown} className="mt-8" />
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-line-strong p-10 text-center">
          <p className="text-lg font-semibold">
            No projects match those filters yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setService("all")
              setTown("all")
            }}
            className="mt-3 text-link underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
