import getStarted from "@/assets/images/moova pngs/get started.png"
import driverOtp from "@/assets/images/moova pngs/Driver OTP.png"
import driverProfile from "@/assets/images/moova pngs/Driver profile.png"
import driverDocuments from "@/assets/images/moova pngs/Driver documents.png"
import driverUnderReview from "@/assets/images/moova pngs/Driver under review.png"
import driverReview from "@/assets/images/moova pngs/Driver review.png"
import driverApproved from "@/assets/images/moova pngs/Driver approved.png"

/** A step of "From sign-up to online in 7 steps.". */
export interface RiderStep {
  eyebrow: string
  title: string
  description: string
  screen: string
  screenAlt: string
}

export const RIDER_STEPS: RiderStep[] = [
  {
    eyebrow: "Step 1 · Download the app",
    title: "Download Moova Driver",
    description: "Get the app from Google Play or the App Store and enter your phone number.",
    screen: getStarted,
    screenAlt: "Let's get started: entering a phone number to create a Driver account",
  },
  {
    eyebrow: "Step 2 · Verify your number",
    title: "Verify your phone",
    description: "Enter the 4-digit code we send by SMS.",
    screen: driverOtp,
    screenAlt: "Entering the 4-digit code sent by SMS",
  },
  {
    eyebrow: "Step 3 · Your profile",
    title: "Create your driver profile",
    description: "Add your photo, name, national ID, city and vehicle type: motorcycle, e-bike, car or van.",
    screen: driverProfile,
    screenAlt: "The driver profile form with photo, name, ID, city and vehicle type",
  },
  {
    eyebrow: "Step 4 · Documents",
    title: "Upload your documents",
    description: "Driver's licence, vehicle registration and LATRA card. Insurance is optional.",
    screen: driverDocuments,
    screenAlt: "Uploading the driving licence, vehicle registration and LATRA card",
  },
  {
    eyebrow: "Step 5 · Review",
    title: "Review and submit",
    description: "Check your details and submit. Verification usually takes 24–48 hours.",
    screen: driverReview,
    screenAlt: "Review your information before submitting",
  },
  {
    eyebrow: "Step 6 · Under review",
    title: "Your account is under review",
    description: "We check your details and notify you by SMS when you are approved.",
    screen: driverUnderReview,
    screenAlt: "Your account is under review",
  },
  {
    eyebrow: "Step 7 · You're ready!",
    title: "Approved: go online",
    description: 'Tap "Go online" and start receiving delivery requests near you.',
    screen: driverApproved,
    screenAlt: "Approved: the Go online button",
  },
]
