import { CAREERS_FORM_ENDPOINT } from "@/api"
import { FIELD_CLASS } from "@/components/forms/field-styles"
import { Field, FormSubmit, SelectBox } from "@/components/forms/FormField"
import { useFormSend } from "@/hooks/useFormSend"
import { cn } from "@/lib/utils"
import { OPEN_APPLICATION, OPEN_ROLES } from "../data/content"
import { CvByEmail } from "./CvByEmail"

const MESSAGES = {
  sent: "Thank you. Your application is with the founders.",
  failed: "We couldn't send your application. Please try again.",
}

interface ApplyFormProps {
  /** The chosen role: the page sets it when an open role's Apply is pressed */
  role: string
  onRoleChange: (role: string) => void
}

/** The application: who you are, the role, your work, your CV and why Moova. */
export function ApplyForm({ role, onRoleChange }: ApplyFormProps) {
  const { status, sentCount, onSubmit } = useFormSend(CAREERS_FORM_ENDPOINT, () => onRoleChange(""))

  return (
    // The page sends the form itself (useFormSend); method and action let the browser send it too,
    // should the page's script not run.
    <form
      method="POST"
      action={CAREERS_FORM_ENDPOINT}
      onSubmit={onSubmit}
      className="rounded-[32px] border-2 border-ink bg-white px-5 py-8 shadow-ink-lg sm:px-10 sm:py-10"
    >
      <div key={sentCount} className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
        <Field id="apply-name" label="Full name">
          <input id="apply-name" name="name" required autoComplete="name" placeholder="Your full name" className={cn(FIELD_CLASS, "h-14")} />
        </Field>
        <Field id="apply-email" label="Email">
          <input
            id="apply-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={cn(FIELD_CLASS, "h-14")}
          />
        </Field>
        <Field id="apply-phone" label="Phone">
          <input id="apply-phone" name="phone" type="tel" autoComplete="tel" placeholder="+255 7XX XXX XXX" className={cn(FIELD_CLASS, "h-14")} />
        </Field>
        <Field id="apply-role" label="Role">
          <SelectBox id="apply-role" name="role" required value={role} onChange={(event) => onRoleChange(event.target.value)}>
            <option value="" disabled>
              Choose a role
            </option>
            {[...OPEN_ROLES.map(({ title }) => title), OPEN_APPLICATION].map((title) => (
              <option key={title} value={title} className="text-ink">
                {title}
              </option>
            ))}
          </SelectBox>
        </Field>
        <Field id="apply-link" label="Link to your work" wide>
          <input
            id="apply-link"
            name="work_link"
            inputMode="url"
            autoComplete="url"
            placeholder="LinkedIn, GitHub or portfolio"
            className={cn(FIELD_CLASS, "h-14")}
          />
        </Field>
        <Field label="CV (optional)" wide>
          <CvByEmail role={role} />
        </Field>
        <Field id="apply-why" label="Why Moova?" wide>
          <textarea
            id="apply-why"
            name="why_moova"
            rows={5}
            placeholder="What would you like to build with us?"
            className={cn(FIELD_CLASS, "resize-y py-4")}
          />
        </Field>
      </div>

      <p className="mt-6 text-label-sm text-ink-muted">
        By applying you agree that Moova may store your details for this and future roles.
      </p>

      <FormSubmit status={status} label="Submit application" messages={MESSAGES} className="mt-6" />
    </form>
  )
}
