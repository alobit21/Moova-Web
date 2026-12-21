import type { CSSProperties } from "react"
import { StepLabel } from "@/components/brand/StepLabel"
import { cn } from "@/lib/utils"
import { SCENE_POSTS, SCENE_ROUTES, SCENE_SMS, SCENE_STEPS, STAGE } from "../data/hero"
import { EXAMPLE_NUMBER, SMS_MESSAGES } from "@/components/brand/sms-messages"
import { SmsCard } from "@/components/brand/SmsCard"

const at = (left: number, top: number): CSSProperties => ({ left, top })

/**
 * The buyer's journey around the hero text: the TikTok post, the shop profile, the WhatsApp chat and
 * Moova's SMS, with the routes to the rider. Drawn on the hero's stage; it floats as one piece once it
 * has entered.
 */
export function HeroScene({ floatDelay, className }: { floatDelay: number; className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 animate-float motion-reduce:animate-none", className)}
      style={{ animationDelay: `${floatDelay}ms` }}
    >
      <svg
        viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
        className="absolute inset-0 size-full"
        fill="none"
        stroke="var(--color-brand-primary)"
        strokeWidth="3"
        strokeDasharray="12 8"
        aria-hidden
      >
        {SCENE_ROUTES.map((route) => (
          <path key={route} d={route} />
        ))}
      </svg>

      {SCENE_POSTS.map(({ src, alt, left, top, width, rotate }) => (
        <img
          key={src}
          src={src}
          alt={alt}
          className="absolute"
          style={{ ...at(left, top), width, rotate: `${rotate}deg` }}
          draggable={false}
        />
      ))}

      <SmsCard
        message={SMS_MESSAGES.onTheWay}
        code={EXAMPLE_NUMBER}
        className="absolute"
        style={{ ...at(SCENE_SMS.left, SCENE_SMS.top), width: SCENE_SMS.width, rotate: `${SCENE_SMS.rotate}deg` }}
      />

      {SCENE_STEPS.map(({ number, label, left, top }) => (
        <StepLabel key={label} number={number} label={label} tone="reward" style={at(left, top)} />
      ))}
    </div>
  )
}
