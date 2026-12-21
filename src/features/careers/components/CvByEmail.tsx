import { SUPPORT_EMAIL } from "@/api"

/**
 * Where the CV goes: by email, since the form service does not take attached files. The link opens
 * a new email with the role in its subject.
 */
export function CvByEmail({ role }: { role: string }) {
  const subject = `CV: ${role || "Moova application"}`
  const href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`

  return (
    <div className="flex min-h-[130px] flex-col items-center justify-center rounded-[14px] border-2 border-dashed border-line bg-surface-merchant px-5 py-6 text-center">
      <p className="text-body text-ink">
        Email your CV to{" "}
        <a href={href} className="font-semibold break-all text-action underline-offset-2 hover:underline">
          {SUPPORT_EMAIL}
        </a>
      </p>
      <p className="mt-1 text-label-sm text-ink-muted">PDF or DOC, with your name and the role in the subject</p>
    </div>
  )
}
