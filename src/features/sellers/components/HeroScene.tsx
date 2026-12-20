import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import { SCENE_MESSAGES, SCENE_POSTS, SCENE_ROUTES, SCENE_STEPS, STAGE } from "../data/hero"
import { MessageCard } from "./MessageCard"
import { StepLabel } from "@/components/brand/StepLabel"

const at = (left: number, top: number): CSSProperties => ({ left, top })

/**
 * The selling journey around the hero text: the post, the DMs, the WhatsApp close and the routes to
 * the rider. Drawn on the hero's stage; it floats as one piece once it has entered.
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
        stroke="var(--color-reward)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="10 10"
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

      {SCENE_MESSAGES.map((message) => (
        <MessageCard key={message.name} message={message} style={at(message.left, message.top)} />
      ))}

      {SCENE_STEPS.map(({ label, left, top }, index) => (
        <StepLabel key={label} number={index + 1} label={label} style={at(left, top)} />
      ))}
    </div>
  )
}
