/**
 * Copies text to the clipboard and tells whether it worked.
 * The Clipboard API exists only on https and localhost (and can be refused), so it falls back to
 * copying a hidden text field, which works on plain http too, such as the site opened by its
 * network address on a phone.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return copyWithTextField(text)
  }
}

function copyWithTextField(text: string) {
  const field = document.createElement("textarea")
  field.value = text
  field.setAttribute("readonly", "")
  // Out of sight, and at 16px so phones don't zoom in on it
  field.style.cssText = "position:fixed;top:0;left:-9999px;font-size:16px"
  document.body.appendChild(field)
  field.select()
  field.setSelectionRange(0, text.length)
  try {
    // The only copy that works without the Clipboard API
    return document.execCommand("copy")
  } catch {
    return false
  } finally {
    field.remove()
  }
}
