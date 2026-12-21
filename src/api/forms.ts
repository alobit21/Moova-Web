/*
 * Where the site's forms send what is filled in (Formspree forms, https://formspree.io/f/<id>).
 * A form whose endpoint is not given yet checks what was filled in but cannot send it.
 */

/** Careers applications. The plan takes no attached files, so applicants email their CV instead. */
export const CAREERS_FORM_ENDPOINT: string | undefined = "https://formspree.io/f/xyejnpoo"

/** Contact page messages. */
export const CONTACT_FORM_ENDPOINT: string | undefined = "https://formspree.io/f/xkjbqzen"

/** Sends one filled-in form. Resolves when the form service has accepted it, throws otherwise. */
export async function submitForm(endpoint: string, data: FormData) {
  const response = await fetch(endpoint, {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  })
  if (!response.ok) {
    throw new Error(`The form was not accepted (${response.status})`)
  }
}
