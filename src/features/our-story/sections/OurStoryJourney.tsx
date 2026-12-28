import { useState } from "react"
import { VideoLightbox, type VideoClip } from "@/components/brand/VideoLightbox"
import { DESKTOP_SCREEN, useMediaQuery } from "@/hooks/useMediaQuery"
import { JourneyStack } from "../components/JourneyStack"
import { JourneyStage } from "../components/JourneyStage"
import { JOURNEY_ID } from "../data/content"

/** Moova's years, 2023 to 2026: a stage they take turns on, or one under another on phones and tablets. */
export function OurStoryJourney() {
  const desktop = useMediaQuery(DESKTOP_SCREEN)
  const [video, setVideo] = useState<VideoClip | null>(null)
  const [videoOpen, setVideoOpen] = useState(false)

  const play = (next: VideoClip) => {
    setVideo(next)
    setVideoOpen(true)
  }

  return (
    // Cancels the page's scroll offset: the journey leaves room for the header itself
    <div id={JOURNEY_ID} className="-scroll-mt-20">
      {desktop ? <JourneyStage paused={videoOpen} onPlay={play} /> : <JourneyStack onPlay={play} />}
      <VideoLightbox video={video} open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  )
}
