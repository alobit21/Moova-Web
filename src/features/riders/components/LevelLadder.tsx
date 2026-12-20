import type { LucideIcon } from "lucide-react"
import { ShieldCheck, Trophy } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { cn } from "@/lib/utils"
import { RIDER_LEVELS, type LevelStatus, type RiderLevel } from "../data/levels"
import { RankShield } from "./RankShield"

const ROW_STYLE: Record<LevelStatus, string> = {
  unlocked: "border border-ink/10 bg-surface-buyer px-[23px] md:min-h-[106px]",
  current: "border-2 border-ink bg-white px-[22px] shadow-[0_4px_0_0_var(--color-ink)] md:min-h-[108px]",
  locked: "border border-ink/10 bg-surface-muted px-[23px] md:min-h-[106px]",
}

const STATUS_BADGE: Record<LevelStatus, { label: string; className: string }> = {
  unlocked: { label: "Unlocked", className: "bg-trust text-white" },
  current: { label: "You are here", className: "bg-ink text-reward" },
  locked: { label: "Locked", className: "bg-white text-ink-muted" },
}

/** The five levels, Copper to Platinum, with what each one unlocks in reputation and in money. */
export function LevelLadder() {
  return (
    <ol className="grid gap-3">
      {RIDER_LEVELS.map((level, index) => (
        <li key={level.name}>
          <Reveal delay={revealDelay(index)}>
            <LevelRow level={level} />
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

function LevelRow({ level }: { level: RiderLevel }) {
  const badge = STATUS_BADGE[level.status]
  const locked = level.status === "locked"

  return (
    <article
      className={cn(
        "grid gap-4 rounded-[20px] py-4 md:grid-cols-[196px_minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-5 md:py-3",
        ROW_STYLE[level.status],
      )}
    >
      <div className="flex items-center gap-[23px]">
        <RankShield metal={level.metal} className={cn("w-[43px] shrink-0", locked && "opacity-45")} />
        <div className="pt-[3px]">
          <h4 className="text-[24px] leading-[1.15] font-bold tracking-[-0.015em] text-ink">{level.name}</h4>
          <p className="mt-1 text-label-sm font-semibold text-ink-muted">{level.points}</p>
          <span
            className={cn(
              "inline-flex h-5 items-center rounded-full px-2 text-label-sm font-bold",
              badge.className,
            )}
          >
            {badge.label}
          </span>
        </div>
      </div>
      <Perk icon={ShieldCheck} label="Reputation" tone="text-brand-primary" text={level.reputation} muted={locked} />
      <Perk icon={Trophy} label="Money" tone="text-trust-strong" text={level.money} muted={locked} />
    </article>
  )
}

interface PerkProps {
  icon: LucideIcon
  label: string
  /** Tailwind text colour of the label and its icon */
  tone: string
  text: string
  /** A locked level's perks are greyed out */
  muted: boolean
}

function Perk({ icon: Icon, label, tone, text, muted }: PerkProps) {
  return (
    <div>
      <p className={cn("flex items-center gap-1.5 text-eyebrow font-bold uppercase", tone)}>
        <Icon className="size-4" strokeWidth={2.5} aria-hidden />
        {label}
      </p>
      <p className={cn("mt-[5px] text-body-sm", muted ? "text-ink-muted" : "text-ink-soft")}>{text}</p>
    </div>
  )
}
