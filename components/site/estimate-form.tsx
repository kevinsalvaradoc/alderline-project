"use client"

import { useSearchParams } from "next/navigation"
import { useRouter } from "nextjs-toploader/app"
import { useId, useRef, useState } from "react"
import {
  ArrowRight,
  CircleNotch,
  Lock,
  WarningCircle,
} from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { track } from "@/lib/analytics"
import { site } from "@/lib/content/site"
import {
  CONTACT_OPTIONS,
  SERVICE_BY_ID,
  SERVICE_OPTIONS,
  type FieldErrors,
} from "@/lib/leads/validate"
import { readAttribution } from "./attribution"
import { actionStyles } from "./button-styles"

/** Underlined, architectural fields: a hairline that turns brand on focus */
const inputClass =
  "peer block w-full border-0 border-b border-line-strong bg-transparent px-0 pt-2 pb-3 text-[17px] text-ink transition-[border-color] duration-300 placeholder:text-ink-3/70 hover:border-ink-3 focus:border-brand focus:ring-0 focus:outline-none aria-[invalid=true]:border-destructive"

function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-1.5">
      <label
        htmlFor={id}
        className="eyebrow flex items-center justify-between text-[11px] text-ink-2"
      >
        {label}
        {optional ? (
          <span className="tracking-normal text-ink-3 normal-case">
            Optional
          </span>
        ) : null}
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
          <WarningCircle className="size-4 shrink-0" aria-hidden />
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

function Choice({
  name,
  value,
  defaultChecked,
  children,
}: {
  name: string
  value: string
  defaultChecked?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="relative flex min-h-[52px] cursor-pointer items-center justify-center rounded-xs border border-line-strong px-4 py-3 text-center text-[15px] font-medium transition-[border-color,background-color,color] duration-300 hover:border-ink-3 has-[:checked]:border-night has-[:checked]:bg-night has-[:checked]:text-on-night has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring dark:has-[:checked]:border-action dark:has-[:checked]:bg-action dark:has-[:checked]:text-on-action">
      <input
        type="radio"
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="sr-only"
      />
      {children}
    </label>
  )
}

export function EstimateForm() {
  const router = useRouter()
  const search = useSearchParams()
  const uid = useId()
  const started = useRef(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(
    noJsErrors[search.get("error") ?? ""] ?? null
  )
  const [pending, setPending] = useState(false)
  const id = (name: string) => `${uid}-${name}`
  const preselected = SERVICE_BY_ID[search.get("service") ?? ""]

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
      onFocus={() => {
        if (started.current) return
        started.current = true
        track("form_start", { position: "contact_form" })
      }}
      onChange={(e) => {
        const name = (e.target as unknown as HTMLInputElement)
          .name as keyof FieldErrors
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
      }}
      className="grid gap-10"
    >
      {formError ? (
        <div
          role="alert"
          className="flex gap-3 rounded-xs border border-destructive/30 bg-destructive/10 p-4 text-[15px] text-destructive"
        >
          <WarningCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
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

      <fieldset className="grid gap-4" aria-describedby={describe("service")}>
        <legend className="eyebrow mb-4 text-[11px] text-ink-2">
          What do you need?
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {SERVICE_OPTIONS.map((s) => (
            <Choice
              key={s}
              name="service"
              value={s}
              defaultChecked={s === preselected}
            >
              {s}
            </Choice>
          ))}
        </div>
        {errors.service ? (
          <p
            id={`${id("service")}-error`}
            className="flex items-center gap-1.5 text-sm font-medium text-destructive"
          >
            <WarningCircle className="size-4" aria-hidden />
            {errors.service}
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-10 sm:grid-cols-2">
        <Field id={id("name")} label="Name" error={errors.name}>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
            className={inputClass}
          />
        </Field>
        <Field id={id("phone")} label="Phone" error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone")}
            className={cn(inputClass, "tabular")}
          />
        </Field>
      </div>

      <div className="grid gap-10 sm:grid-cols-2">
        <Field id={id("email")} label="Email" error={errors.email} optional>
          <input
            id={id("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
            className={inputClass}
          />
        </Field>
        <Field
          id={id("address")}
          label="Property address"
          error={errors.address}
        >
          <input
            id={id("address")}
            name="address"
            autoComplete="street-address"
            required
            placeholder="Street, city and ZIP"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={describe("address")}
            className={inputClass}
          />
        </Field>
      </div>

      <fieldset className="grid gap-4">
        <legend className="eyebrow mb-4 flex w-full items-center justify-between text-[11px] text-ink-2">
          Best way to reach you
          <span className="tracking-normal text-ink-3 normal-case">
            Optional
          </span>
        </legend>
        <div className="grid grid-cols-3 gap-2.5">
          {CONTACT_OPTIONS.map((c) => (
            <Choice key={c} name="contactBy" value={c}>
              {c}
            </Choice>
          ))}
        </div>
      </fieldset>

      <Field
        id={id("message")}
        label="About the project"
        hint="A leak, a storm date, or what you would like done."
        optional
      >
        <textarea
          id={id("message")}
          name="message"
          rows={3}
          aria-describedby={describe("message", true)}
          className={cn(inputClass, "resize-y leading-relaxed")}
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

      <div className="flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-ink-3">
          <Lock className="size-4 shrink-0" aria-hidden />
          Used only to reply to this request.
        </p>
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className={cn(actionStyles({ tone: "action", size: "lg" }), "sm:min-w-64")}
        >
          {pending ? (
            <>
              <CircleNotch className="animate-spin" aria-hidden />
              Sending
            </>
          ) : (
            <>
              Request an Estimate
              <ArrowRight
                aria-hidden
                className="transition-transform duration-500 group-hover/btn:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
