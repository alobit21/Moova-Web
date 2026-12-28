import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import AOS from "aos"
import "aos/dist/aos.css"
import { AppRoutes } from "@/app/router"
import { CookieCard } from "@/components/cookies/CookieCard"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { ScrollControls } from "@/components/layout/ScrollControls"
import { Loader } from "@/components/ui/loader"

/** The default header sits 24px from the top of the page, as on Company. */
const PLAIN_HEADER_OFFSET_PX = 24

/** Pages that draw their own header (the revamp pages), and the old tracking addresses that lead to Tracking. */
const REVAMPED_PATHS = /^\/(sellers|templates|stories|riders|customers|company|our-story|careers|contact|track(ing)?(\/[^/]+)?)?\/?$/

/** How long a page has to draw before the page scrolls to the section a link asked for. */
const SECTION_SCROLL_DELAY_MS = 100

function App() {
  const location = useLocation()
  const standalone = /^\/(r|feedback|s|shop)\//.test(location.pathname)
  // The revamp pages place their own header; the others (legal, rate, 404) get the default one
  const ownHeader = REVAMPED_PATHS.test(location.pathname)
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
      offset: 40,
    })
    AOS.refresh()

    // Smooth transition from initial loading state to app interface
    const timer = setTimeout(() => {
      setIsInitialLoading(false)
    }, 350)

    return () => clearTimeout(timer)
  }, [])

  // A link to a section of another page opens that page right at the section; within a page, it
  // scrolls there smoothly. A page opened without a section starts at its top.
  const lastPathRef = useRef<string | null>(null)
  useEffect(() => {
    const samePage = lastPathRef.current === location.pathname
    lastPathRef.current = location.pathname
    const behavior: ScrollBehavior = samePage ? "smooth" : "instant"
    const section = location.hash ? document.getElementById(location.hash.slice(1)) : null

    if (!section) {
      window.scrollTo({ top: 0, behavior })
      return
    }
    // After the new page has drawn
    const timer = setTimeout(() => section.scrollIntoView({ behavior }), SECTION_SCROLL_DELAY_MS)
    return () => clearTimeout(timer)
  }, [location.pathname, location.hash])

  return (
    <div className="relative min-h-screen">
      {/* Global Initial Site Loader */}
      <Loader
        fullScreen
        show={isInitialLoading}
        size="lg"
        text="Be Trusted from the first click"
        subtext="Turn every first delivery into a reason for customers to come back."
      />
      {/* The review page is a page of its own (private link from a message): no site navigation around it */}
      {!standalone && !ownHeader && <SiteHeader offset={PLAIN_HEADER_OFFSET_PX} />}
      <AppRoutes />
      {!standalone && <SiteFooter />}
      {!standalone && <ScrollControls />}
      {!standalone && <CookieCard />}
    </div>
  )
}

export default App