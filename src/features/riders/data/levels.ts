import type { RankMetal } from "../components/RankShield"

/** Where the rider stands on a level: passed, on it now, or still ahead. */
export type LevelStatus = "unlocked" | "current" | "locked"

/** A row of the levels ladder: what the level unlocks in reputation and in money. */
export interface RiderLevel {
  name: string
  metal: RankMetal
  points: string
  status: LevelStatus
  reputation: string
  money: string
}

/** The ladder as the reference shows it, for a rider on Silver. */
export const RIDER_LEVELS: RiderLevel[] = [
  {
    name: "Copper",
    metal: "copper",
    points: "0 – 999 pts",
    status: "unlocked",
    reputation: "Your public rider profile goes live: rating, deliveries and rank.",
    money: "Earn 10 points on every verified delivery and join Michezo games.",
  },
  {
    name: "Bronze",
    metal: "bronze",
    points: "1,000 – 1,999 pts",
    status: "unlocked",
    reputation: "A Bronze badge appears on your profile when shops view you.",
    money: "Qualify for bigger shares of game prize pools.",
  },
  {
    name: "Silver",
    metal: "silver",
    points: "2,000 – 2,999 pts",
    status: "current",
    reputation: "Shops see you as a trusted, proven rider.",
    money: "Priority on nearby orders: more trips in a day.",
  },
  {
    name: "Gold",
    metal: "gold",
    points: "3,000 – 3,999 pts",
    status: "locked",
    reputation: "\"Top rider\" badge when shops choose a rider for Boda Wangu.",
    money: "Higher share of game rewards and partner offers.",
  },
  {
    name: "Platinum",
    metal: "platinum",
    points: "4,000+ pts",
    status: "locked",
    reputation: "The highest trust level on Moova.",
    money: "First access to the Moova EV bike programme.",
  },
]
