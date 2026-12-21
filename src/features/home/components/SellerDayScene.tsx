import { Box, Heart, MessageSquare } from "lucide-react"
import { InstagramGlyph } from "@/components/brand/glyphs"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { SmsCard } from "@/components/brand/SmsCard"
import { SMS_MESSAGES } from "@/components/brand/sms-messages"
import { cn } from "@/lib/utils"
import { MERCHANT_HOME_SCREEN, NEW_ORDER_TIMES, RIDER_CALLS, SELLER_DOUBTS } from "../data/content"

/** The panel behind each moment's scene. */
const PANEL = "relative grid min-h-[340px] place-items-center overflow-hidden rounded-[20px] p-6 sm:min-h-[400px] lg:h-[500px]"

/** The left side of the seller's-day card: one scene per moment. */
export function SellerDayScene({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <TheSale />
    case 1:
      return <TheScramble />
    case 2:
      return <TheDoubt />
    default:
      return <TheRelief />
  }
}

/** 09:12: a post on the seller's page, with the orders coming in beside it. */
function TheSale() {
  return (
    <div className={cn(PANEL, "bg-surface-merchant")}>
      <div className="flex items-center gap-4">
        <article className="w-[200px] -rotate-3 overflow-hidden rounded-[22px] border-2 border-ink bg-white shadow-ink sm:w-[240px]">
          <header className="flex items-center gap-2 px-4 py-3">
            <span className="size-6 rounded-full bg-energy" aria-hidden />
            <span className="text-body-sm font-bold text-ink">your_shop</span>
            <InstagramGlyph className="ml-auto size-4 text-ink" aria-hidden />
          </header>
          <div className="grid h-[150px] place-items-center bg-surface-merchant-strong sm:h-[190px]">
            <Box className="size-10 text-ink" strokeWidth={1.5} aria-hidden />
          </div>
          <footer className="px-4 py-3">
            <div className="flex gap-2 text-ink" aria-hidden>
              <Heart className="size-4" />
              <MessageSquare className="size-4" />
            </div>
            <p className="mt-1.5 text-label-sm text-ink">New in today · DM to order</p>
          </footer>
        </article>

        <div className="flex flex-col gap-3">
          {NEW_ORDER_TIMES.map((time) => (
            <p key={time} className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-action px-3 py-1 text-label-sm font-semibold whitespace-nowrap text-white">
              <span className="size-1.5 rounded-full bg-white" aria-hidden />
              New order · {time}
            </p>
          ))}
          <p className="mt-4 text-body-sm font-bold text-brand-primary">This could be your shop.</p>
        </div>
      </div>
    </div>
  )
}

/** 11:40: the minutes going by while no rider answers. */
function TheScramble() {
  return (
    <div className={cn(PANEL, "place-items-start bg-feed-pink sm:p-10")}>
      <div>
        <p className="text-[64px] leading-none font-bold tracking-[-0.04em] text-energy sm:text-[88px]">12:47</p>
        <p className="mt-3 text-[18px] font-semibold text-ink">minutes gone, still no rider...</p>
        <ul className="mt-6 flex flex-col items-start gap-3">
          {RIDER_CALLS.map(({ label, note }) => (
            <li key={label} className="inline-flex items-center gap-3 rounded-[12px] bg-white px-4 py-2.5 shadow-float">
              <span className="text-body-sm font-bold text-ink">{label}</span>
              <span className="text-label-sm text-ink-muted">{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** 17:30: the questions left once the parcel is gone. */
function TheDoubt() {
  return (
    <div className={cn(PANEL, "bg-ink")}>
      <ul className="flex w-full max-w-[420px] flex-col gap-5">
        {SELLER_DOUBTS.map((doubt, index) => (
          <li
            key={doubt}
            className={cn(
              "w-fit rounded-[12px] bg-white px-4 py-2.5 text-body-sm font-bold text-ink",
              index % 2 === 1 && "self-end"
            )}
          >
            {doubt}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** With Moova: the app found the rider, the shop is verified and the buyer has the delivered SMS. */
function TheRelief() {
  return (
    <div className={cn(PANEL, "bg-surface-merchant")}>
      <div className="relative">
        <PhoneFrame src={MERCHANT_HOME_SCREEN} alt="The Moova Merchant app" width={190} className="mx-auto" />
        <div className="absolute top-8 -left-24 hidden flex-col items-start gap-3 sm:flex">
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface-buyer px-3 py-1 text-label-sm font-semibold text-ink">
            <span className="size-1.5 rounded-full bg-trust" aria-hidden />
            Verified shop · 4.8★
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-reward px-3 py-1 text-label-sm font-semibold text-ink">
            <span className="size-1.5 rounded-full bg-trust" aria-hidden />
            Rider found · 2 min
          </p>
        </div>
        <SmsCard message={SMS_MESSAGES.delivered} className="absolute bottom-6 -left-20 w-[230px] max-sm:hidden" />
      </div>
    </div>
  )
}
