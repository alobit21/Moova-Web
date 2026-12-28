import { Link, useLocation } from "react-router-dom"
import { Reveal } from "@/components/animation/Reveal"
import { COMPANY_PAGES } from "@/lib/site-links"
import { cn } from "@/lib/utils"

/** The small rounded bar at the top of the Company pages: Our Story, Career and Contact Us. */
export function CompanyTabs({ className }: { className?: string }) {
  const { pathname } = useLocation()

  return (
    <Reveal variant="hero" className={cn("flex justify-center px-5", className)}>
      <nav aria-label="Company" className="rounded-full border-2 border-ink bg-white p-1">
        <ul className="flex items-center">
          {COMPANY_PAGES.map(({ label, href }) => {
            const active = pathname === href
            return (
              <li key={href}>
                <Link
                  to={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-9 items-center gap-2 rounded-full px-3.5 text-[15px] font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-label",
                    active ? "bg-action text-white" : "text-ink hover:text-action"
                  )}
                >
                  {active && <span className="size-2 rounded-full bg-white" aria-hidden />}
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </Reveal>
  )
}
