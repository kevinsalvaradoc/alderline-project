"use client"

import { useSearchParams } from "next/navigation"
import { useRouter } from "nextjs-toploader/app"
import { useId, useState } from "react"
import { ArrowRight, CircleNotch, WarningCircle } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { track } from "@/lib/analytics"
import { site } from "@/lib/content/site"
import { SERVICE_OPTIONS, type FieldErrors } from "@/lib/leads/validate"
import { readAttribution } from "./attribution"
import { actionStyles } from "./button-styles"

const inputClass =
  "block w-full rounded-md border border-line-strong bg-surface px-4 text-[17px] text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-ink-3 hover:border-ink-3 focus:border-blue focus:shadow-[0_0_0_3px_var(--blue-tint)] focus:outline-none aria-[invalid=true]:border-destructive"

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-sm text-ink-3">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          className="flex items-center gap-1.5 text-sm font-medium text-destructive"
        >
          <WarningCircle
            weight="bold"
            className="size-4 shrink-0"
            aria-hidden
          />
          {error}
        </p>
      ) : null}
    </div>
  )
}

const noJsErrors: Record<string, string> = {
  invalid: "Some details were missing. Please check the form and try again.",
  rate: "Too many requests from this connection. Please call us instead.",
  send: "We could not send your request. Please call us.",
}

export function EstimateForm() {
  const router = useRouter()
  const search = useSearchParams()
  const uid = useId()
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(
    noJsErrors[search.get("error") ?? ""] ?? null
  )
  const [pending, setPending] = useState(false)
  const id = (name: string) => `${uid}-${name}`

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPending(true)
    setFormError(null)
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...readAttribution() }),
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok) {
        track("form_submit", {
          position: "contact_form",
          service: data.service,
        })
        router.push("/thank-you")
        return
      }
      if (json.errors) {
        setErrors(json.errors)
        const first = Object.keys(json.errors)[0]
        document.getElementById(id(first))?.focus()
      } else {
        setFormError(json.message ?? noJsErrors.send)
      }
    } catch {
      setFormError(noJsErrors.send)
    }
    setPending(false)
  }

  const describe = (name: keyof FieldErrors, hint?: boolean) =>
    errors[name] ? `${id(name)}-error` : hint ? `${id(name)}-hint` : undefined

  return (
    <form
      action="/api/estimate"
      method="post"
      noValidate
      onSubmit={onSubmit}
      onChange={(e) => {
        const name = (e.target as unknown as HTMLInputElement)
          .name as keyof FieldErrors
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
      }}
      className="grid gap-6"
    >
      {formError ? (
        <div
          role="alert"
          className="flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-4 text-[15px] text-destructive"
        >
          <WarningCircle
            weight="bold"
            className="mt-0.5 size-5 shrink-0"
            aria-hidden
          />
          <p>
            {formError}{" "}
            <a
              href={site.phone.href}
              className="font-semibold tabular underline"
            >
              {site.phone.display}
            </a>
          </p>
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("name")} label="Name" error={errors.name}>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
            className={cn(inputClass, "h-[52px]")}
          />
        </Field>
        <Field id={id("phone")} label="Phone number" error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone")}
            className={cn(inputClass, "h-[52px] tabular")}
          />
        </Field>
      </div>

      <Field
        id={id("address")}
        label="Property address"
        error={errors.address}
        hint="Street, city and ZIP of the home that needs work."
      >
        <input
          id={id("address")}
          name="address"
          autoComplete="street-address"
          required
          aria-invalid={Boolean(errors.address)}
          aria-describedby={describe("address", true)}
          className={cn(inputClass, "h-[52px]")}
        />
      </Field>

      <fieldset className="grid gap-3" aria-describedby={describe("service")}>
        <legend className="mb-1 text-[15px] font-semibold">Service</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {SERVICE_OPTIONS.map((s) => (
            <label
              key={s}
              className="relative flex min-h-[52px] cursor-pointer items-center gap-3 rounded-md border border-line-strong bg-surface px-4 py-3 text-[15px] font-medium transition-colors hover:border-ink has-[:checked]:border-blue has-[:checked]:bg-blue-tint has-[:checked]:text-blue-deep has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue"
            >
              <input
                type="radio"
                name="service"
                value={s}
                required
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="size-4 shrink-0 rounded-full border-[2.5px] border-ink-3 bg-surface peer-checked:border-blue peer-checked:bg-blue"
              />
              {s}
            </label>
          ))}
        </div>
        {errors.service ? (
          <p
            id={`${id("service")}-error`}
            className="flex items-center gap-1.5 text-sm font-medium text-destructive"
          >
            <WarningCircle weight="bold" className="size-4" aria-hidden />
            {errors.service}
          </p>
        ) : null}
      </fieldset>

      <Field
        id={id("message")}
        label="Anything we should know? (optional)"
        hint="A leak, storm date, or what you'd like done."
      >
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          aria-describedby={describe("message", true)}
          className={cn(inputClass, "py-3 leading-relaxed")}
        />
      </Field>

      {/* Honeypot */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className={cn(
            actionStyles({ tone: "ink", size: "lg" }),
            "sm:min-w-64"
          )}
        >
          {pending ? (
            <>
              <CircleNotch weight="bold" className="animate-spin" aria-hidden />
              Sending
            </>
          ) : (
            <>
              Request an Estimate
              <ArrowRight weight="bold" aria-hidden />
            </>
          )}
        </button>
        <p className="text-sm text-ink-3">
          We use your details only to reply to this request.
        </p>
      </div>
    </form>
  )
}
