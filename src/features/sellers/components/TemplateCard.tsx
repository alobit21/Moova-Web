import { LoaderIcon } from "@/components/brand/LoaderIcon"
import type { MoovaLinkTemplate } from "../data/templates"

/** One template: the top of its page, its name and category, and "Soon". */
export function TemplateCard({ template }: { template: MoovaLinkTemplate }) {
  const { place, category, preview, shop } = template

  return (
    <article>
      <img src={preview} alt={`The ${place} template, shown on ${shop}'s page`} className="w-full" draggable={false} />
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[20px] leading-7 font-bold text-ink">{place}</h3>
          <p className="text-body-sm text-ink-soft">{category}</p>
        </div>
        <span className="inline-flex h-9 items-center rounded-full border-2 border-ink bg-feed-lilac px-4 text-label font-semibold text-ink">
          Soon
        </span>
      </div>
    </article>
  )
}

/** Shown beside a category's template: more of its kind are on the way. */
export function MoreTemplatesCard({ category }: { category: string }) {
  return (
    <div className="flex aspect-[280/420] flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-action bg-surface-merchant px-6 text-center">
      <LoaderIcon className="size-8 text-ink" aria-hidden />
      <h3 className="mt-4 text-[20px] leading-7 font-bold text-ink">More {category} templates</h3>
      <p className="mt-3 text-body-sm text-ink-soft">
        New looks are on the way. Every one keeps your verified delivery record built in.
      </p>
    </div>
  )
}
