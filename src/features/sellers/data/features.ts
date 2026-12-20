import createDelivery from "@/assets/images/moova pngs/Create delivery.png"
import almostThere from "@/assets/images/moova pngs/Almost there.png"
import myCustomers from "@/assets/images/moova pngs/My customers.png"
import smartSales from "@/assets/images/moova pngs/Smart sales.png"
import dashboard from "@/assets/images/moova pngs/Dashboard.png"
import orderDelivered from "@/assets/images/moova pngs/Order delivered.png"

/** A card of the "Your shop, your way." rail: what the app does, over the screen that does it. */
export interface SellerFeature {
  title: string
  description: string
  screen: string
  screenAlt: string
  /** Tailwind background class */
  tone: string
}

export const SELLER_FEATURES: SellerFeature[] = [
  {
    title: "Create a delivery in seconds.",
    description: "Pickup, drop-off and price in one form. The fee shows upfront.",
    screen: createDelivery,
    screenAlt: "The Create delivery form with the route and the delivery fee",
    tone: "bg-surface-merchant-strong",
  },
  {
    title: "Every order, tracked live.",
    description: 'Rider name, plate and live map. No more "uko wapi?" calls.',
    screen: almostThere,
    screenAlt: "Live tracking with the rider's name, plate and map",
    tone: "bg-surface-buyer",
  },
  {
    title: "Know your customers.",
    description: "See who buys, who is on time, and who hasn't come back.",
    screen: myCustomers,
    screenAlt: "The My Customers list with orders and on-time rate",
    tone: "bg-feed-pink",
  },
  {
    title: "Record every sale.",
    description: "Smart Sales: log sales in seconds and get daily reports.",
    screen: smartSales,
    screenAlt: "The Sales screen with the shop link, Record Sale and the daily report",
    tone: "bg-reward",
  },
  {
    title: "See your whole business.",
    description: "Deliveries, failures and late riders flagged before buyers complain.",
    screen: dashboard,
    screenAlt: "The delivery overview dashboard",
    tone: "bg-feed-lilac",
  },
  {
    title: "Get rated. Reorder in 1 tap.",
    description: "Delivered orders collect Verified reviews and repeat in one tap.",
    screen: orderDelivered,
    screenAlt: "The Order Delivered confirmation",
    tone: "bg-surface-merchant-strong",
  },
]
