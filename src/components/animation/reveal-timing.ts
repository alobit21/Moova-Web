/** Gap between items revealed together, and the most any item waits (as in the reference site). */
const REVEAL_STAGGER_MS = 120
const REVEAL_MAX_DELAY_MS = 720

/** Entrance delay for the item at `index` in reading order. */
export function revealDelay(index: number) {
  return Math.min(index * REVEAL_STAGGER_MS, REVEAL_MAX_DELAY_MS)
}
