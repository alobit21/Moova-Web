import { ArrowRight, Menu } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import moovaLogo from "@/assets/images/logo/Merchant.png"
import { PillButton } from "@/components/brand/PillButton"
import { SmartLink } from "@/components/brand/SmartLink"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { usePinned } from "@/hooks/usePinned"
import { SITE_LINKS, SITE_NAV } from "@/lib/site-links"
import { cn } from "@/lib/utils"

/** How far the header pins from the top of the screen once the page scrolls under it. */
const PIN_TOP_PX = 12

interface HeaderCta {
  label: string
  href: string | undefined
}

interface SiteHeaderProps {
  /** Gap between the element above and the header, in px: 48 on Home, 25 on the audience pages. */
  offset?: number
  cta?: HeaderCta
  /** The design shows Log in on Home only. */
  showLogin?: boolean
  /** The wordmark in the logo pill: the Merchant logo by default, the Driver logo on Riders. */
  logo?: string
}

const START_FREE: HeaderCta = { label: "Start free", href: SITE_LINKS.startFree }

/**
 * The revamp's header: logo, audience nav, log in and the primary CTA. It slides in on load, scrolls
 * with the page until it is 12px from the top, then stays there with a shadow.
 *
 * Place it straight after the element above it: it takes no room in the flow and is drawn `offset`px
 * below that point, so the section behind it leaves room for it: the offset plus the header's
 * height: 68px on a 1440 screen, scaling with the screen width down to 48px
 * (as the reference scales its header).
 */
export function SiteHeader({ offset = 48, cta = START_FREE, showLogin = true, logo = moovaLogo }: SiteHeaderProps) {
  const { pathname } = useLocation()
  const [headerRef, pinned] = usePinned<HTMLElement>(PIN_TOP_PX)

  return (
    // Sticks `offset`px above the pin line, so the header drawn `offset`px lower pins exactly at it
    <div className="sticky z-50 h-0" style={{ top: PIN_TOP_PX - offset }}>
      <header
        ref={headerRef}
        style={{ top: offset }}
        className={cn(
          "absolute inset-x-0 animate-nav-in transition-[filter] duration-300",
          pinned && "drop-shadow-[0_12px_28px_rgb(20_39_94/0.16)]"
        )}
      >
        <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 md:px-10 xl:px-20">
          <Link
            to="/"
            aria-label="Moova home"
            className="flex h-[clamp(48px,4.72vw,68px)] items-center rounded-full border-2 border-ink bg-white px-[clamp(14px,1.39vw,20px)]"
          >
            <img src={logo} alt="Moova" className="h-[clamp(24px,2.5vw,36px)] w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden rounded-full border-2 border-ink bg-white p-1.5 lg:block">
            <ul className="flex items-center">
              {SITE_NAV.map((link) => {
                const active = pathname === link.href
                return (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-full px-[clamp(12px,1.11vw,16px)] py-1.5 text-[clamp(15px,1.18vw,17px)] leading-6 font-medium",
                        active ? "bg-action text-white" : "text-ink"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* From lg the actions keep Home's width (Log in + Start free), so the nav stays put across pages */}
          <div className="flex items-center justify-end gap-3 lg:min-w-[220px]">
            {showLogin && (
              <SmartLink
                href={SITE_LINKS.login}
                className="hidden h-10 items-center rounded-full px-4 text-[clamp(15px,1.18vw,17px)] font-medium text-brand-primary motion-press lg:inline-flex"
              >
                Log in
              </SmartLink>
            )}
            <PillButton href={cta.href} size="md" className="hidden sm:inline-flex">
              {cta.label} <ArrowRight className="size-5" aria-hidden />
            </PillButton>
            <MobileMenu pathname={pathname} cta={cta} showLogin={showLogin} />
          </div>
        </div>
      </header>
    </div>
  )
}

function MobileMenu({ pathname, cta, showLogin }: { pathname: string; cta: HeaderCta; showLogin: boolean }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border-2 border-ink bg-white text-ink motion-press lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
            <span className="sr-only">Open menu</span>
          </button>
        }
      />
      <DropdownMenuContent align="end" sideOffset={10} className="z-50 w-[calc(100vw-2.5rem)] max-w-72 p-2">
        {SITE_NAV.map((link) => (
          <DropdownMenuItem
            key={link.href}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-2.5 text-label font-medium",
              pathname === link.href ? "bg-surface-merchant font-semibold text-action" : "text-ink"
            )}
            render={<Link to={link.href}>{link.label}</Link>}
          />
        ))}
        {showLogin && (
          <DropdownMenuItem
            className="cursor-pointer rounded-lg px-3 py-2.5 text-label font-medium text-brand-primary"
            render={<SmartLink href={SITE_LINKS.login}>Log in</SmartLink>}
          />
        )}
        <DropdownMenuItem
          className="mt-2 justify-center rounded-full bg-action py-3 text-label font-semibold text-white sm:hidden"
          render={<SmartLink href={cta.href}>{cta.label}</SmartLink>}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
