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
  PROPERTY_OPTIONS,
  ROOF_OPTIONS,
  SERVICE_BY_ID,
  SERVICE_OPTIONS,
  type FieldErrors,
} from "@/lib/leads/validate"
import { readAttribution } from "./attribution"
import { actionStyles } from "./button-styles"

/** Underlined, architectural fields: a hairline that turns blue on focus */
const inputClass =
  "peer block w-full border-0 border-b border-line-strong bg-transparent px-0 pt-2 pb-3 text-[17px] text-ink transition-[border-color] duration-300 placeholder:text-ink-3/80 hover:border-ink-3 focus:border-brand focus:ring-0 focus:outline-none aria-[invalid=true]:border-destructive"

const labelClass = "eyebrow flex items-center justify-between text-[11px] text-ink-2"

function Required() {
  return (
    <span aria-hidden className="ml-1 text-brand-ink">
      *
    </span>
  )
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p
      id={id}
      className="flex items-center gap-1.5 text-sm font-medium text-destructive"
    >
      <WarningCircle className="size-4 shrink-0" aria-hidden />
      {children}
    </p>
  )
}

function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className={labelClass}>
        <span>
          {label}
          {required ? <Required /> : null}
        </span>
        {!required ? (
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
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  )
}

const noJsErrors: Record<string, string> = {
  invalid:
    "Your request was not submitted. Some details were missing; please check the form and try again, or call us at",
  rate: "Your request was not submitted because of too many attempts. Please call us at",
  send: "Your request was not submitted. Please try again, or call us at",
}

/** Large, tappable tile for a radio or checkbox */
function Choice({
  type = "radio",
  name,
  value,
  defaultChecked,
  marker,
  children,
}: {
  type?: "radio" | "checkbox"
  name: string
  value: string
  defaultChecked?: boolean
  /** Hook for CSS-only reveals elsewhere in the form */
  marker?: string
  children: React.ReactNode
}) {
  return (
    <label className="relative flex min-h-[52px] cursor-pointer items-center justify-center rounded-xs border border-line-strong px-3 py-3 text-center text-[15px] font-medium transition-[border-color,background-color,color] duration-300 hover:border-ink-3 has-[:checked]:border-night has-[:checked]:bg-night has-[:checked]:text-on-night has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring dark:has-[:checked]:border-action dark:has-[:checked]:bg-action dark:has-[:checked]:text-on-action">
      <input
        type={type}
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        data-choice={marker}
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
    const form = new FormData(e.currentTarget)
    const data = {
      ...Object.fromEntries(form),
      services: form.getAll("services"),
    }
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...readAttribution() }),
      })
      const json = await res.json().catch(() => ({}))
      // The confirmation page only ever follows a confirmed success
      if (res.ok && json.ok) {
        track("form_submit", {
          position: "contact_form",
          services: data.services.join(", "),
          property_type: String(form.get("propertyType") ?? ""),
        })
        router.push("/thank-you")
        return
      }
      if (json.errors) {
        setErrors(json.errors)
        const first = Object.keys(json.errors)[0]
        document.getElementById(id(first))?.focus()
        setFormError(noJsErrors.invalid)
      } else {
        setFormError(noJsErrors[res.status === 429 ? "rate" : "send"])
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
      className="group/form grid gap-10"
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
            .
          </p>
        </div>
      ) : null}

      <p className="-mb-4 text-sm text-ink-3">
        <span aria-hidden className="text-brand-ink">
          *
        </span>{" "}
        Required field
      </p>

      <div className="grid gap-10 sm:grid-cols-2">
        <Field id={id("name")} label="Full name" error={errors.name} required>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            aria-required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
            className={inputClass}
          />
        </Field>
        <Field id={id("phone")} label="Phone number" error={errors.phone} required>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone")}
            className={cn(inputClass, "tabular")}
          />
        </Field>
      </div>

      <div className="grid gap-10 sm:grid-cols-2">
        <Field id={id("email")} label="Email address" error={errors.email} required>
          <input
            id={id("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
            className={inputClass}
          />
        </Field>
        <Field
          id={id("address")}
          label="Property address or ZIP"
          error={errors.address}
          required
        >
          <input
            id={id("address")}
            name="address"
            autoComplete="street-address"
            required
            aria-required
            placeholder="e.g. 1234 W Belmont Ave or 60634"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={describe("address")}
            className={inputClass}
          />
        </Field>
      </div>

      <fieldset className="grid gap-4">
        <legend className={cn(labelClass, "mb-4 w-full")}>
          Property type
          <span className="tracking-normal text-ink-3 normal-case">
            Optional
          </span>
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {PROPERTY_OPTIONS.map((p) => (
            <Choice key={p} name="propertyType" value={p}>
              {p}
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset
        className="grid gap-4"
        aria-describedby={describe("services")}
      >
        <legend className={cn(labelClass, "mb-4 w-full")}>
          <span>
            Service needed
            <Required />
          </span>
          <span className="tracking-normal text-ink-3 normal-case">
            Select all that apply
          </span>
        </legend>
        <div
          id={id("services")}
          tabIndex={-1}
          className="grid grid-cols-2 gap-2.5 outline-none sm:grid-cols-3"
        >
          {SERVICE_OPTIONS.map((s) => (
            <Choice
              key={s}
              type="checkbox"
              name="services"
              value={s}
              defaultChecked={s === preselected}
              marker={s === "Roofing" ? "roofing" : undefined}
            >
              {s}
            </Choice>
          ))}
        </div>
        <ErrorText id={`${id("services")}-error`}>{errors.services}</ErrorText>

        {/* Roofing follow-up: CSS reveals it when Roofing is checked, so it
            also works without JavaScript */}
        <div className="hidden gap-3 border-l border-line-strong pl-5 group-has-[[data-choice=roofing]:checked]/form:grid">
          <p className="text-[15px] text-ink-2">
            What kind of roofing work?{" "}
            <span className="text-ink-3">(optional)</span>
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {ROOF_OPTIONS.map((r) => (
              <Choice key={r} name="roofType" value={r}>
                {r}
              </Choice>
            ))}
          </div>
        </div>
      </fieldset>

      <Field
        id={id("message")}
        label="Project description"
        hint="Residential roofing, a commercial TPO roof, siding, gutters or anything else."
      >
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          placeholder="Tell us about your project, any issues you've noticed, or the work you're considering."
          aria-describedby={describe("message", true)}
          className={cn(inputClass, "resize-y leading-relaxed")}
        />
      </Field>

      <fieldset className="grid gap-4">
        <legend className={cn(labelClass, "mb-4 w-full")}>
          Preferred contact method
          <span className="tracking-normal text-ink-3 normal-case">
            Optional
          </span>
        </legend>
        <div className="grid grid-cols-3 gap-2.5">
          {CONTACT_OPTIONS.map((c) => (
            <Choice
              key={c}
              name="contactBy"
              value={c}
              marker={c === "Text message" ? "sms" : undefined}
            >
              {c}
            </Choice>
          ))}
        </div>
        {/* Text consent: shown only when Text message is selected */}
        <p className="hidden text-sm leading-relaxed text-ink-2 group-has-[[data-choice=sms]:checked]/form:block">
          By choosing text message, you agree that Alderline Exteriors may
          text the number above about this request. These are not marketing
          messages. Message and data rates may apply; reply STOP to opt out.
        </p>
      </fieldset>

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
        <p className="flex items-start gap-2 text-sm text-ink-3">
          <Lock className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            Used only to respond to this request. See our{" "}
            <a href="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </span>
        </p>
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className={cn(
            actionStyles({ tone: "action", size: "lg" }),
            "w-full sm:w-auto sm:min-w-64"
          )}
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
