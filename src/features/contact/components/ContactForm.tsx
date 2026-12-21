import { useState } from "react"
import { CONTACT_FORM_ENDPOINT } from "@/api"
import { FIELD_CLASS } from "@/components/forms/field-styles"
import { Field, FormSubmit, SelectBox } from "@/components/forms/FormField"
import { useFormSend } from "@/hooks/useFormSend"
import { cn } from "@/lib/utils"
import { CONTACT_TOPICS } from "../data/content"

const MESSAGES = {
  sent: "Thank you. Our team will reply by email or SMS.",
  failed: "We couldn't send your message. Please try again.",
}

/** The message to the team: who you are, what it is about (a chip picks it too) and the message. */
export function ContactForm() {
  const [topic, setTopic] = useState(CONTACT_TOPICS[0])
  const { status, sentCount, onSubmit } = useFormSend(CONTACT_FORM_ENDPOINT, () => setTopic(CONTACT_TOPICS[0]))

  return (
    // The page sends the form itself (useFormSend); method and action let the browser send it too,
    // should the page's script not run.
    <form
      method="POST"
      action={CONTACT_FORM_ENDPOINT}
      onSubmit={onSubmit}
      className="rounded-[32px] border-2 border-ink bg-white px-5 py-8 shadow-ink-lg sm:px-10 sm:py-10"
    >
      <div key={sentCount} className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
        <Field id="contact-name" label="Your name">
          <input id="contact-name" name="name" required autoComplete="name" placeholder="Your full name" className={cn(FIELD_CLASS, "h-14")} />
        </Field>
        <Field id="contact-email" label="Email">
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={cn(FIELD_CLASS, "h-14")}
          />
        </Field>
        <Field id="contact-phone" label="Phone (optional)">
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="+255 7XX XXX XXX" className={cn(FIELD_CLASS, "h-14")} />
        </Field>
        <Field id="contact-topic" label="About">
          <SelectBox id="contact-topic" name="topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
            {CONTACT_TOPICS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectBox>
        </Field>
        <Field id="contact-message" label="Message" wide>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Include your MOV- tracking number if it is about a delivery."
            className={cn(FIELD_CLASS, "resize-y py-4")}
          />
        </Field>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5" role="group" aria-label="What is it about?">
        {CONTACT_TOPICS.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={topic === option}
            onClick={() => setTopic(option)}
            className={cn(
              "h-9 rounded-full border-2 border-ink px-4 text-label-sm font-semibold text-ink motion-press-text",
              topic === option ? "bg-surface-merchant-strong" : "bg-white"
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <FormSubmit status={status} label="Send message" messages={MESSAGES} className="mt-8" />
    </form>
  )
}
