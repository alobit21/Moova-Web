import { useEffect, useRef, useState } from "react"
import { ArrowRight, Check, Link2 } from "lucide-react"
import moovaLinkPages from "@/assets/images/sellers/moova-link-pages.png"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { LiveActivity } from "@/components/sections/LiveActivity"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { copyText } from "@/lib/copy-text"

/** How long "Link copied" shows on the button. */
const COPIED_MS = 2000

/**
 * The live activity, then "Love a shop that doesn't use Moova yet?": the buyer sends this page to a
 * shop, or goes on to the sellers page.
 */
export function CustomersInvite() {
  const visualRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id="invite" aria-labelledby="invite-title" className="bg-white px-5 pt-16 md:px-10 md:pt-24 xl:px-20">
      <div className="mx-auto max-w-page">
        <LiveActivity className="h-[52px] rounded-full bg-ink" />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] items-center gap-10 overflow-hidden rounded-[36px] border-2 border-ink bg-brand-primary px-6 py-10 shadow-ink md:mt-14 md:px-14 md:py-14 lg:grid-cols-[minmax(0,1fr)_auto]">
          <Reveal>
            <p className="inline-flex h-[31px] items-center rounded-full border-2 border-ink bg-reward px-4 text-label-sm font-semibold text-ink">
              Your favourite shop is missing out
            </p>
            <h2
              id="invite-title"
              className="mt-5 max-w-[520px] text-[32px] leading-[1.1] font-bold tracking-[-0.03em] text-white md:text-[48px] md:leading-[1.06]"
            >
              Love a shop that doesn't use Moova yet?
            </h2>
            <p className="mt-4 max-w-[520px] text-body text-white md:text-[18px]">
              Send them this page. With Moova they get a verified Moova Link, real reviews and repeat buyers. You get SMS
              updates like these on every order.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <ShareButton />
              <PillButton href="/sellers" variant="secondary" size="md">
                I sell online too <ArrowRight className="size-5" aria-hidden />
              </PillButton>
            </div>
          </Reveal>

          {/* The Moova Link pages, smaller on smaller laptops and under the text on phones */}
          <div
            ref={visualRef}
            className="justify-self-center lg:justify-self-auto lg:[zoom:0.62] xl:[zoom:0.72] design:[zoom:0.78]"
          >
            <Reveal delay={revealDelay(1)}>
              <img
                src={moovaLinkPages}
                alt="Mwanga Shop's Moova Link pages with its rating, reviews and moova.ee/mwangashop"
                draggable={false}
                className="w-[484px] max-w-full animate-float motion-reduce:animate-none"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Shares this page through the phone's share sheet; where there is none, copies its link. */
function ShareButton() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  async function share() {
    const url = window.location.origin + window.location.pathname
    if (navigator.share) {
      // Closing the share sheet rejects: nothing to do
      await navigator.share({ title: document.title, url }).catch(() => {})
      return
    }
    if (!(await copyText(url))) return
    setCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), COPIED_MS)
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-label font-semibold text-brand-primary motion-press"
    >
      <span aria-live="polite">{copied ? "Link copied" : "Share with a shop"}</span>
      {copied ? <Check className="size-5" aria-hidden /> : <Link2 className="size-5 -rotate-45" aria-hidden />}
    </button>
  )
}
