import { Dialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"

/** A filmed clip with sound. */
export interface VideoClip {
  src: string
  title: string
}

interface VideoLightboxProps {
  /** Kept while the lightbox fades out, so the video doesn't vanish before it */
  video: VideoClip | null
  open: boolean
  onClose: () => void
}

/** Plays a clip with sound over the page. Closes with the button, Escape or a click outside. */
export function VideoLightbox({ video, open, onClose }: VideoLightboxProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-ink/85 backdrop-blur-sm transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-[60] aspect-[9/16] h-[min(86dvh,900px,calc((100vw-3rem)*16/9))] -translate-1/2 outline-none transition-[opacity,transform] duration-[300ms,450ms] ease-[ease,var(--ease-spring)] data-ending-style:opacity-0 data-starting-style:translate-y-[calc(-50%+24px)] data-starting-style:scale-[0.94] data-starting-style:opacity-0">
          <Dialog.Title className="sr-only">{video?.title}</Dialog.Title>
          {video && (
            <video
              src={video.src}
              controls
              autoPlay
              playsInline
              className="size-full rounded-3xl border-[3px] border-white bg-black object-contain shadow-float"
            />
          )}
          <Dialog.Close
            aria-label="Close video"
            className="absolute -top-3.5 -right-3.5 grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink bg-white text-ink shadow-ink transition-colors hover:bg-action hover:text-white"
          >
            <X className="size-5" aria-hidden />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
