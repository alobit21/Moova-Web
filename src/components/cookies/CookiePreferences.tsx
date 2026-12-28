import { useState } from "react"
import { Switch } from "@base-ui/react/switch"
import { ArrowLeft, X } from "lucide-react"
import { pillButton } from "@/components/brand/pill-button"
import { saveCookieChoice, type CookieChoice } from "@/lib/cookie-consent"
import { cn } from "@/lib/utils"
import { CookieTitle } from "./CookieTitle"

const OPTIONAL_COOKIES: { key: keyof CookieChoice; label: string; detail: string }[] = [
  { key: "analytics", label: "Analytics", detail: "Anonymous page visits, so we can improve the site." },
  { key: "marketing", label: "Marketing", detail: "Measures our ads and campaigns on social media." },
]

const ALL_OFF: CookieChoice = { analytics: false, marketing: false }

interface CookiePreferencesProps {
  titleId: string
  /** The saved choice, or null on a first visit */
  choice: CookieChoice | null
  /** Leaves without saving: back to the banner on a first visit, otherwise closes the card */
  onBack: () => void
}

/** One switch per kind of cookie. */
export function CookiePreferences({ titleId, choice, onBack }: CookiePreferencesProps) {
  const [draft, setDraft] = useState(choice ?? ALL_OFF)
  const BackIcon = choice ? X : ArrowLeft

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <CookieTitle id={titleId}>Cookie preferences</CookieTitle>
        <button
          type="button"
          onClick={onBack}
          aria-label={choice ? "Close" : "Back"}
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-ink hover:bg-surface-merchant focus-visible:outline-2 focus-visible:outline-action"
        >
          <BackIcon className="size-4.5" aria-hidden />
        </button>
      </div>
      <p className="mt-2.5">Choose which cookies Moova can use. Essential cookies are always on.</p>
      <div className="mt-3">
        <CookieRow label="Essential · always on" detail="Needed for pages, menus and tracking links to work." checked disabled />
        {OPTIONAL_COOKIES.map(({ key, label, detail }) => (
          <CookieRow
            key={key}
            label={label}
            detail={detail}
            checked={draft[key]}
            onChange={(checked) => setDraft({ ...draft, [key]: checked })}
          />
        ))}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => saveCookieChoice(draft)}
          className={cn(pillButton({ size: "sm" }), "flex-auto cursor-pointer")}
        >
          Save preferences
        </button>
        <button
          type="button"
          onClick={() => saveCookieChoice({ analytics: true, marketing: true })}
          className={cn(pillButton({ variant: "secondary", size: "sm" }), "flex-auto cursor-pointer")}
        >
          Accept all
        </button>
      </div>
    </>
  )
}

interface CookieRowProps {
  label: string
  detail: string
  checked: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
}

function CookieRow({ label, detail, checked, disabled, onChange }: CookieRowProps) {
  return (
    <label className={cn("flex items-center gap-4 border-t border-line py-2.5", !disabled && "cursor-pointer")}>
      <span className="flex-1">
        <span className="block font-semibold text-ink">{label}</span>
        <span className="block text-label-sm">{detail}</span>
      </span>
      <Switch.Root
        checked={checked}
        disabled={disabled}
        onCheckedChange={onChange}
        className="flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-ink bg-surface-muted px-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action data-checked:bg-action data-disabled:opacity-45"
      >
        <Switch.Thumb className="size-4 rounded-full border-2 border-ink bg-white transition-[translate] duration-200 data-checked:translate-x-5" />
      </Switch.Root>
    </label>
  )
}
