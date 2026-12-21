import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import AOS from "aos"
import "aos/dist/aos.css"
import { AppRoutes } from "@/app/router"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { ScrollControls } from "@/components/layout/ScrollControls"
import { Loader } from "@/components/ui/loader"

/** The default header sits 24px from the top of the page, as on Company. Like Sellers, it leaves out Log in: the legal pages open on blue. */
const PLAIN_HEADER_OFFSET_PX = 24

/** Pages that draw their own header (the revamp pages), and the old tracking addresses that lead to Customers. */
const REVAMPED_PATHS = /^\/(sellers|riders|customers|company|track(ing)?(\/[^/]+)?)?\/?$/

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

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "")
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" })
        }, 100)
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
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
      {!standalone && !ownHeader && <SiteHeader offset={PLAIN_HEADER_OFFSET_PX} showLogin={false} />}
      <AppRoutes />
      {!standalone && <SiteFooter />}
      {!standalone && <ScrollControls />}
    </div>
  )
}

export default App