import { LiveActivity } from "@/components/sections/LiveActivity"

/** The live activity band under the hero. */
export function RidersTicker() {
  return (
    <section aria-label="Live on Moova" className="bg-ink">
      <div className="mx-auto max-w-page px-5 md:px-10 xl:px-20">
        <LiveActivity className="h-[88px]" />
      </div>
    </section>
  )
}
