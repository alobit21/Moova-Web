import { FILM_FRAMES } from "../data/content"

/** Enough copies of the row to fill the widest screens while it moves by one of them. */
const COPIES = 3

/** Moova's years as a roll of film, moving by behind the hero's cards. */
export function FilmStrip() {
  return (
    <div className="film-strip absolute top-[195px] -right-[130px] -left-[130px] h-[250px] origin-top-left overflow-hidden border-y-2 border-ink bg-brand-primary shadow-[0_18px_40px_rgb(0_0_0/0.25)]">
      <div className="film-reel flex w-max">
        {Array.from({ length: COPIES }, (_, copy) => (
          <div key={copy} className="relative flex h-[246px] items-center" aria-hidden={copy > 0}>
            <span className="film-holes absolute inset-x-0 top-[9px]" aria-hidden />
            <span className="film-holes absolute inset-x-0 bottom-[9px]" aria-hidden />
            {FILM_FRAMES.map(({ picture, caption }) => (
              <figure key={caption} className="relative mx-2.5 h-[170px] w-[260px] shrink-0 overflow-hidden rounded-lg">
                <img src={picture.src} alt="" draggable={false} className="size-full object-cover" style={{ objectPosition: picture.focus }} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-3.5 pt-10 pb-3 text-[14px] leading-tight font-semibold whitespace-nowrap text-white">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
