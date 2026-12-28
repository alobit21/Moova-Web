import { SmartLink } from "@/components/brand/SmartLink"
import { pillButton } from "@/components/brand/pill-button"
import { saveCookieChoice } from "@/lib/cookie-consent"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { CookieTitle } from "./CookieTitle"

const textLinkClass =
  "cursor-pointer rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"

/** What a first visit is asked. */
export function CookieBanner({ titleId, onManage }: { titleId: string; onManage: () => void }) {
  return (
    <>
      <CookieTitle id={titleId}>Cookies help Moova work better</CookieTitle>
      <p className="mt-2.5">
        We use essential cookies to keep the site working. With your OK, we also use analytics cookies to see which pages help
        sellers most. Change this any time in More → Cookie settings.
      </p>
      <div className="mt-3.5 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => saveCookieChoice({ analytics: true, marketing: true })}
          className={cn(pillButton({ size: "sm" }), "flex-auto cursor-pointer")}
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => saveCookieChoice({ analytics: false, marketing: false })}
          className={cn(pillButton({ variant: "secondary", size: "sm" }), "flex-auto cursor-pointer")}
        >
          Reject non-essential
        </button>
      </div>
      <div className="mt-3.5 flex flex-wrap justify-between gap-x-4 gap-y-2 text-label-sm">
        <button type="button" onClick={onManage} className={cn(textLinkClass, "text-ink")}>
          Manage preferences
        </button>
        <SmartLink href={SITE_LINKS.cookiePolicy} className={cn(textLinkClass, "text-action underline")}>
          Read our cookie policy
        </SmartLink>
      </div>
    </>
  )
}
