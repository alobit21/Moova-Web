import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import AOS from "aos"
import "aos/dist/aos.css"
import { Header } from "@/components/layout/Header"
import { AppRoutes } from "@/app/router"
import { Footer } from "@/features/landing/sections/Footer"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { ScrollControls } from "@/components/layout/ScrollControls"
import { Loader } from "@/components/ui/loader"

/** Pages rebuilt from the revamp design, and the old tracking addresses that now lead to Customers. */
const REVAMPED_PATHS = /^\/(sellers|riders|customers|track(ing)?(\/[^/]+)?)?\/?$/

function App() {
  const location = useLocation()
  const standalone = /^\/(r|feedback|s|shop)\//.test(location.pathname)
  // The revamped pages carry their own header and use the new footer
  const revamped = REVAMPED_PATHS.test(location.pathname)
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
      {!standalone && !revamped && <Header />}
      <AppRoutes />
      {!standalone && (revamped ? <SiteFooter /> : <Footer />)}
      {!standalone && <ScrollControls />}
    </div>
  )
}

export default App