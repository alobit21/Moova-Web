import type { SVGProps } from "react"

/* Brand marks the icon set doesn't carry (lucide dropped brand icons). */

export function InstagramGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function GooglePlayGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 26" aria-hidden {...props}>
      <path d="M1.2.6 13.4 12.9 1.2 25.2A1.9 1.9 0 0 1 .5 23.7V2.1c0-.6.3-1.2.7-1.5Z" fill="#00D7FE" />
      <path d="m17.4 8.9-4 4L1.2.6C1.6.3 2.3.2 2.9.6l14.5 8.3Z" fill="#00F076" />
      <path d="m17.4 16.9-14.5 8.3c-.6.4-1.3.3-1.7 0l12.2-12.3 4 4Z" fill="#F5304F" />
      <path d="m22.4 14.6-5 2.3-4-4 4-4 5 2.9c1.2.7 1.2 2.1 0 2.8Z" fill="#FFC900" />
    </svg>
  )
}

/** The Google Play triangle in Moova's own colours, as the Riders design draws it. */
export function BrandPlayGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M1 1.5 12.5 11.75 1 22Z" fill="var(--color-trust)" />
      {/* The design's blue here is its own (not the action blue) */}
      <path d="M1 1.5 14.5 8.6V11.75H12.5Z" fill="#2F5BE0" />
      <path d="M1 22 12.5 11.75H14.5V14.9Z" fill="var(--color-energy)" />
      <path d="M14.5 8.6 20.5 11.75 14.5 14.9Z" fill="var(--color-reward)" />
    </svg>
  )
}

export function AppleGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z" />
    </svg>
  )
}
