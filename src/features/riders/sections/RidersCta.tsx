import riderMchezo from "@/assets/images/moova pngs/Rider Mchezo.png"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { RankShield } from "../components/RankShield"

/** The Michezo screen is drawn 224px wide here. */
const SCREEN_WIDTH = 224

/**
 * "Your first level starts today.": the closing call to download, where the header's "Join as rider"
 * leads (#rider-cta).
 */
export function RidersCta() {
  const zoomRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id="rider-cta" aria-labelledby="rider-cta-title" className="bg-white px-5 pb-[60px] md:px-10 xl:px-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 overflow-hidden rounded-[40px] border-2 border-ink bg-ink px-8 py-12 shadow-ink-panel md:px-16 lg:h-[605px] lg:grid-cols-[minmax(0,1fr)_auto] lg:py-0">
        <div ref={zoomRef}>
          <Reveal>
            <RankShield metal="copper" className="ml-[5px] w-[78px]" />
            <h2 id="rider-cta-title" className="mt-[25px] text-mobile-h2 font-bold text-white md:text-display-h1 md:tracking-[-0.03em]">
              Your first level starts today.
            </h2>
            <p className="mt-[23px] text-body-lg text-white">Download Moova Driver, upload your documents and go online.</p>
            <div className="mt-[23px] flex flex-wrap gap-4">
              <StoreBadge store="googlePlay" href={SITE_LINKS.driverGooglePlay} tone="light" size="lg" palette="brand" />
              <StoreBadge store="appStore" href={SITE_LINKS.driverAppStore} tone="light" size="lg" palette="brand" />
            </div>
          </Reveal>
        </div>

        {/* Drawn at its design size from 1440; smaller laptops get a slightly smaller phone. Under the text on phones */}
        <Reveal delay={revealDelay(1)} className="justify-self-center lg:justify-self-auto lg:[zoom:0.86] xl:[zoom:0.94] design:[zoom:1]">
          <PhoneFrame src={riderMchezo} alt="A live Michezo Hub game in Moova Driver" width={SCREEN_WIDTH} />
        </Reveal>
      </div>
    </section>
  )
}
