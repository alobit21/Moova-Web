import { useState, type FormEvent } from "react"
import { submitForm } from "@/api"

export type FormSendStatus = "idle" | "sending" | "sent" | "failed"

/**
 * Sends a form to its endpoint when it is submitted (after the browser's own checks), and tracks how
 * it went. `sentCount` grows with every form sent: use it as the fields' key to draw them afresh, empty.
 * With no endpoint yet nothing can be sent, and the form reports that it failed.
 */
export function useFormSend(endpoint: string | undefined, onSent?: () => void) {
  const [status, setStatus] = useState<FormSendStatus>("idle")
  const [sentCount, setSentCount] = useState(0)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!endpoint) {
      setStatus("failed")
      return
    }
    setStatus("sending")
    try {
      await submitForm(endpoint, new FormData(event.currentTarget))
      setSentCount((count) => count + 1)
      onSent?.()
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  return { status, sentCount, onSubmit }
}
