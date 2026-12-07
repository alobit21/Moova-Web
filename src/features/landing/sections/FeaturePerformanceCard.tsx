import { Card, CardContent } from "@/components/ui/card"
import performancePhone from "@/assets/features/performance-bg.png"
import dollarIcon from "@/assets/features/measure-growth.png"

export function FeaturePerformanceCard() {
  return (
    <Card className="h-full overflow-hidden rounded-3xl border-0 bg-[#F6F9F8] dark:bg-[#0F1727] p-0 shadow-none">
      <CardContent className="flex h-full flex-col p-8 pb-0 sm:p-10 sm:pb-0">
        <div className="flex items-center justify-start">
          <img src={dollarIcon} alt="" className="h-12 w-12 sm:h-14 sm:w-14" />
        </div>

        <h3 className="mt-5 text-2xl font-bold leading-tight text-blue-900 dark:text-blue-100 sm:text-3xl">
          Measure Delivery Performance
        </h3>

        <div className="mt-6 flex flex-1 items-end justify-center sm:justify-end overflow-hidden">
          <img
            src={performancePhone}
            alt="Moova app shop profile screen showing order stats and rating"
            className="w-[85%] max-w-[280px] sm:max-w-[340px] translate-x-0 sm:translate-x-4 translate-y-4 dark:rounded-t-2xl"
          />
        </div>
      </CardContent>
    </Card>
  )
}