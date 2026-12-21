import type { ComponentProps, ReactNode } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { pillButton } from "@/components/brand/pill-button"
import type { FormSendStatus } from "@/hooks/useFormSend"
import { cn } from "@/lib/utils"
import { FIELD_CLASS } from "./field-styles"

interface FieldProps {
  /** The input the label names. Without one the label is a plain heading, for a part with no input. */
  id?: string
  label: string
  /** Spans both columns */
  wide?: boolean
  children: ReactNode
}

/** A labelled field in a two-column form grid. */
export function Field({ id, label, wide, children }: FieldProps) {
  const labelClass = "mb-2.5 block text-label font-bold text-ink"

  return (
    <div className={cn(wide && "sm:col-span-2")}>
      {id ? (
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
      ) : (
        <p className={labelClass}>{label}</p>
      )}
      {children}
    </div>
  )
}

/** A select drawn like the text boxes, with its chevron. Grey while nothing is chosen. */
export function SelectBox({ value, className, children, ...rest }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select value={value} className={cn(FIELD_CLASS, "h-14 appearance-none pr-12", !value && "text-ink-muted", className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-5 size-5 -translate-y-1/2 text-ink" aria-hidden />
    </div>
  )
}

interface FormSubmitProps {
  status: FormSendStatus
  label: string
  /** What the form says under the button once it has been sent, or failed to be */
  messages: { sent: string; failed: string }
  className?: string
}

/** The form's send button, and the line under it that says how sending went. */
export function FormSubmit({ status, label, messages, className }: FormSubmitProps) {
  const message = status === "sent" || status === "failed" ? messages[status] : undefined

  return (
    <div className={className}>
      <button type="submit" disabled={status === "sending"} className={cn(pillButton({ size: "lg" }), "disabled:opacity-70")}>
        {status === "sending" ? "Sending…" : label} <ArrowRight className="size-5" aria-hidden />
      </button>
      <p role="status" className={cn("text-body-sm font-semibold", message && "mt-4", status === "sent" ? "text-trust-strong" : "text-energy")}>
        {message}
      </p>
    </div>
  )
}
