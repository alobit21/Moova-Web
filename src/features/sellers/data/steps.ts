import signUp from "@/assets/images/moova pngs/Sign up.png"
import shopCategory from "@/assets/images/moova pngs/Shop category.png"
import welcomeGift from "@/assets/images/moova pngs/Welcome gift.png"
import orderDeliveredRate from "@/assets/images/sellers/order-delivered-rate.png"

/** A step of "Start delivering in 4 steps.". */
export interface SellerStep {
  eyebrow: string
  title: string
  description: string
  screen: string
  screenAlt: string
}

export const SELLER_STEPS: SellerStep[] = [
  {
    eyebrow: "Step 1 · Download & sign up",
    title: "Download Moova Merchant",
    description: "Get the app on Google Play or the App Store and sign up with your phone number. No paperwork.",
    screen: signUp,
    screenAlt: "Welcome to Moova: sign in with your phone number",
  },
  {
    eyebrow: "Step 2 · Your shop",
    title: "Set up your shop",
    description: "Add your shop name, logo, category and pickup location in under 2 minutes.",
    screen: shopCategory,
    screenAlt: "What do you sell? Choosing the shop's category",
  },
  {
    eyebrow: "Step 3 · Your welcome gift",
    title: "Your first delivery is free",
    description: "Your shop is ready. Use WELCOME1 and the first delivery is on us, plus a Newcomer Badge.",
    screen: welcomeGift,
    screenAlt: "Welcome to Moova! The Newcomer Badge and the WELCOME1 gift",
  },
  {
    eyebrow: "Step 4 · Track & get rated",
    title: "Delivered, rated, repeat",
    description: "Your buyer follows the order by SMS, then rates it. Reorder in one tap next time.",
    screen: orderDeliveredRate,
    screenAlt: "Order Delivered! with the delivery rating",
  },
]
