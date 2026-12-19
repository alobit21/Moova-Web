import { Box, Heart, MessageSquare, Music2, Phone, Play } from "lucide-react"
import { InstagramGlyph } from "@/components/brand/glyphs"
import { cn } from "@/lib/utils"
import { HERO_NOTIFICATIONS } from "../data/hero"
import { NotificationCard } from "./NotificationCard"

/**
 * The hero's right side: where a sale starts (Instagram, chat, TikTok) and the SMS updates that follow.
 * Laid out on the design's 630 x 660 stage and zoomed to fit the column. The scene floats as one,
 * starting `floatDelay` ms after load, once its entrance has played.
 */
export function HeroMockups({ floatDelay }: { floatDelay: number }) {
  return (
    <div
      aria-hidden
      className="relative h-[660px] w-[630px] [zoom:0.55] sm:[zoom:0.9] lg:[zoom:0.72] xl:[zoom:0.88] design:[zoom:1]"
    >
      <div className="absolute inset-0 animate-float" style={{ animationDelay: `${floatDelay}ms` }}>
        <InstagramPost />
        <LiveBadge />
        <ChatThread />
        <TikTokPost />
        {HERO_NOTIFICATIONS.map(({ position, ...notification }) => (
          <NotificationCard key={notification.title} {...notification} className={cn("absolute", position)} />
        ))}
      </div>
    </div>
  )
}

const CARD = "absolute overflow-hidden border-[3px] border-ink shadow-ink"

function InstagramPost() {
  return (
    <div className={cn(CARD, "top-[5px] left-[42px] w-[308px] -rotate-[4deg] rounded-[24px] bg-white")}>
      <div className="flex items-center gap-2.5 px-4 py-3">
        <span className="size-8 rounded-full bg-energy" />
        <span className="text-[17px] font-bold text-ink">mwanga_shop</span>
        <InstagramGlyph className="ml-auto size-5 text-ink" />
      </div>
      <div className="grid h-[255px] place-items-center bg-surface-merchant-strong">
        <Box className="size-14 text-ink" strokeWidth={1.5} />
      </div>
      <div className="px-4 pt-3 pb-4 text-ink">
        <div className="flex gap-3">
          <Heart className="size-5" />
          <MessageSquare className="size-5" />
        </div>
        <p className="mt-2.5 text-[15px] text-ink-soft">Ankara wrap dress · TZS 45,000 · DM to order</p>
      </div>
    </div>
  )
}

function LiveBadge() {
  return (
    <span className="absolute top-[33px] left-[380px] inline-flex items-center gap-2 rounded-full border-2 border-ink bg-energy px-3.5 py-1.5 text-label-sm font-semibold text-white">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/80" />
        <span className="relative size-2 rounded-full bg-white" />
      </span>
      LIVE · 3 orders on the way
    </span>
  )
}

function ChatThread() {
  return (
    <div className={cn(CARD, "top-[115px] left-[292px] w-[308px] rotate-[3deg] rounded-[20px] bg-white")}>
      <div className="flex items-center gap-2.5 bg-action px-4 py-3 text-white">
        <span className="size-8 rounded-full bg-white" />
        <span className="text-[17px] font-bold">Mwanga Shop</span>
        <Phone className="ml-auto size-5" />
      </div>
      <div className="space-y-3 p-4 pb-12 text-body-sm text-ink">
        <p className="w-fit max-w-[80%] rounded-2xl border-2 border-ink/70 bg-surface-merchant-strong px-3 py-2">
          I want this! When can it arrive?
        </p>
        <p className="w-fit max-w-[90%] rounded-2xl border-2 border-ink/70 bg-white px-3 py-2">
          Today! You'll get a link to track your order.
        </p>
        <p className="text-label-sm font-semibold text-trust-strong">Order confirmed</p>
      </div>
    </div>
  )
}

function TikTokPost() {
  return (
    <div className={cn(CARD, "top-[300px] left-[345px] w-[280px] -rotate-[4deg] rounded-[22px] bg-brand-primary p-4 text-white")}>
      <div className="flex items-center justify-between">
        <span className="text-[17px] font-bold">@kariakoo.kicks</span>
        <Music2 className="size-5" />
      </div>
      <div className="mt-3 grid h-[230px] place-items-center rounded-2xl bg-white">
        <Play className="size-9 text-ink" strokeWidth={1.5} />
      </div>
      <p className="mt-3 text-[15px]">New drop! Same-day delivery in Dar es Salaam</p>
    </div>
  )
}
