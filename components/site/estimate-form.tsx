"use client"

import { useRouter } from "nextjs-toploader/app"
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react"
import {
  ArrowRight,
  CircleNotch,
  Lock,
  WarningCircle,
} from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { adsConversion, setUserData, track } from "@/lib/analytics"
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

const labelClass =
  "eyebrow flex items-center justify-between text-[11px] text-ink-2"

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

const noopSubscribe = () => () => {}

type FormPreset = {
  service: (typeof SERVICE_OPTIONS)[number]
  roofType?: (typeof ROOF_OPTIONS)[number]
}

/**
 * The estimate form. `preset` is for ad landing pages: the service is fixed
 * (sent as hidden fields, so it also works without JavaScript) and the
 * optional property-type, service and contact-preference questions are left
 * out to keep the form short.
 */
export function EstimateForm({
  position = "contact_form",
  preset,
}: {
  position?: string
  preset?: FormPreset
} = {}) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const uid = useId()
  const started = useRef(false)
  const mountedAt = useRef(0)
  useEffect(() => {
    mountedAt.current = Date.now()
  }, [])
  const [errors, setErrors] = useState<FieldErrors>({})
  // undefined until the visitor submits; before that, show any ?error= from a no-JS post
  const [submitError, setFormError] = useState<string | null | undefined>()
  const urlError = useSyncExternalStore(
    noopSubscribe,
    () =>
      noJsErrors[
        new URLSearchParams(window.location.search).get("error") ?? ""
      ] ?? null,
    () => null
  )
  const formError = submitError === undefined ? urlError : submitError
  const [pending, setPending] = useState(false)
  const id = (name: string) => `${uid}-${name}`

  /*
   * Read the URL after mount, not during render: useSearchParams would make
   * the static HTML ship without the form (it bails out to client rendering).
   * ?service= pre-checks a service.
   */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const service = SERVICE_BY_ID[q.get("service") ?? ""]
    const input = service
      ? formRef.current?.querySelector<HTMLInputElement>(
          `input[name="services"][value="${service}"]`
        )
      : null
    if (input) input.checked = true
  }, [])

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
        body: JSON.stringify({
          ...data,
          ...readAttribution(),
          // Spam check: people take more than a few seconds to fill the form
          elapsedMs: mountedAt.current ? Date.now() - mountedAt.current : null,
        }),
      })
      const json = await res.json().catch(() => ({}))
      // The confirmation page only ever follows a confirmed success
      if (res.ok && json.ok) {
        track("form_submit", {
          position,
          services: data.services.join(", "),
          property_type: String(form.get("propertyType") ?? ""),
        })
        setUserData({
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
        })
        adsConversion("lead", typeof json.id === "string" ? json.id : undefined)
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
      ref={formRef}
      action="/api/estimate"
      method="post"
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        if (started.current) return
        started.current = true
        track("form_start", { position })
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

      <div className={cn("grid gap-10", !preset && "sm:grid-cols-2")}>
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
        <Field
          id={id("phone")}
          label="Phone number"
          error={errors.phone}
          required
        >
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

      <div className={cn("grid gap-10", !preset && "sm:grid-cols-2")}>
        <Field
          id={id("email")}
          label="Email address"
          error={errors.email}
          required
        >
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

      {preset ? (
        <>
          <input type="hidden" name="services" value={preset.service} />
          {preset.roofType ? (
            <input type="hidden" name="roofType" value={preset.roofType} />
          ) : null}
        </>
      ) : (
        <>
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
                  marker={s === "Roofing" ? "roofing" : undefined}
                >
                  {s}
                </Choice>
              ))}
            </div>
            <ErrorText id={`${id("services")}-error`}>
              {errors.services}
            </ErrorText>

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
        </>
      )}

      <Field
        id={id("message")}
        label="Project description"
        hint={
          preset
            ? undefined
            : "Residential roofing, a commercial TPO roof, siding, gutters or anything else."
        }
      >
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          placeholder="Tell us about your project, any issues you've noticed, or the work you're considering."
          aria-describedby={describe("message", !preset)}
          className={cn(inputClass, "resize-y leading-relaxed")}
        />
      </Field>

      {preset ? null : (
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
      )}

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

      <div
        className={cn(
          "flex flex-col gap-5 border-t border-line pt-8",
          !preset && "sm:flex-row sm:items-center sm:justify-between"
        )}
      >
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
            preset ? "w-full" : "w-full sm:w-auto sm:min-w-64"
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
