import { Fragment } from "react"
import { Link } from "react-router-dom"
import moovaLogo from "@/assets/images/logo/Moova White Footer.png"
import { INSTAGRAM_LINK, LINKEDIN_LINK, WHATSAPP_DISPLAY_PHONE, WHATSAPP_PHONE_NUMBER } from "@/api"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SITE_LINKS } from "@/lib/site-links"

interface FooterLink {
  label: string
  /** Undefined while the page doesn't exist yet: the label shows without a link. */
  href: string | undefined
}

const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "For sellers", href: "/sellers" },
      { label: "For riders", href: "/riders" },
      { label: "Track an order", href: SITE_LINKS.track },
      { label: "Moova Verified", href: SITE_LINKS.verified },
      { label: "Shop Link", href: SITE_LINKS.shopLink },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/company" },
      { label: "Stories", href: SITE_LINKS.stories },
      { label: "Careers", href: SITE_LINKS.careers },
      { label: "Contact", href: SITE_LINKS.contact },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: SITE_LINKS.faq },
      { label: "Seller guides", href: undefined },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms-and-conditions" },
    ],
  },
]

const CONTACT_LINKS: FooterLink[] = [
  { label: "Instagram", href: INSTAGRAM_LINK },
  { label: "LinkedIn", href: LINKEDIN_LINK },
  { label: `Call/SMS ${WHATSAPP_DISPLAY_PHONE}`, href: `tel:+${WHATSAPP_PHONE_NUMBER}` },
]

const linkClass = "transition-colors hover:text-reward"

/** The revamp's footer: the brand, the site map, the store badges and the company line. */
export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 pt-[62px] pb-16 text-white md:px-10 xl:px-20">
      <div className="mx-auto max-w-page">
        {/* The design's fixed columns from 1440; below it they share the width */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.8fr)_repeat(3,minmax(0,1fr))_auto] lg:gap-x-8 design:grid-cols-[minmax(0,419fr)_minmax(0,230fr)_minmax(0,193fr)_minmax(0,220fr)_auto] design:gap-x-0">
          <Reveal>
            <Link to="/" aria-label="Moova home" className="inline-block">
              <img src={moovaLogo} alt="Moova" className="h-[50px] w-auto" />
            </Link>
            <p className="mt-[13px] max-w-[300px] text-body text-white">Building trust in African commerce, one delivery at a time.</p>
          </Reveal>

          {FOOTER_COLUMNS.map(({ title, links }, index) => (
            <Reveal key={title} delay={revealDelay(index + 1)}>
              <nav aria-label={title}>
                <h2 className="text-eyebrow font-bold text-reward uppercase">{title}</h2>
                <ul className="mt-2.5 space-y-3">
                  {links.map(({ label, href }) => (
                    <li key={label} className="text-body">
                      <SmartLink href={href} className={href ? linkClass : undefined}>
                        {label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
          ))}

          <Reveal delay={revealDelay(4)}>
            <h2 className="text-eyebrow font-bold text-reward uppercase">Get the app</h2>
            <div className="mt-2.5 flex flex-col items-start gap-3">
              <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
              <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
            </div>
          </Reveal>
        </div>

        <div className="mt-[47px] flex flex-wrap justify-between gap-4 border-t border-white/20 pt-12 text-body-sm text-white">
          <p>© 2026 Moova Logistics · Dar es Salaam, Tanzania</p>
          <p>
            {CONTACT_LINKS.map(({ label, href }, index) => (
              <Fragment key={label}>
                {index > 0 && " · "}
                <SmartLink href={href} className={linkClass}>
                  {label}
                </SmartLink>
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
