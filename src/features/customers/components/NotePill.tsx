import { cn } from "@/lib/utils"

/** The blue pill with a yellow dot that points out what a picture shows ("Call your rider any time"). */
export function NotePill({ children, className }: { children: string; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex h-[42px] items-center gap-2 rounded-full border-2 border-ink bg-brand-primary px-4 text-label font-semibold whitespace-nowrap text-white shadow-ink",
        className
      )}
    >
      <span className="size-2 rounded-full bg-reward" aria-hidden />
      {children}
    </p>
  )
}
