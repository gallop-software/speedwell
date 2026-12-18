import { clsx } from 'clsx'
import { HlsVideo } from '@/components/hls-video'

export interface VideoBackgroundProps {
  /** Full address of the HLS master playlist on the CDN */
  src: string
  /** Full address of the poster shown until the video starts */
  poster: string
  /** Gradient overlay classes */
  gradientOverlay?: string
  /** Additional className for the container */
  className?: string
}

/**
 * A silent, looping video filling its nearest positioned parent, under a
 * gradient that keeps the text over it readable. It is decoration, so it
 * is hidden from screen readers.
 */
export function VideoBackground({
  src,
  poster,
  gradientOverlay = 'bg-gradient-to-br from-purple-900/40 via-overlay/60 to-overlay/80',
  className,
}: VideoBackgroundProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className={clsx('absolute inset-0 z-0 overflow-hidden', className)}
      >
        <HlsVideo
          src={src}
          poster={poster}
          controls={false}
          fit="cover"
          className="w-full h-full"
        />
      </div>

      {/* Background gradient overlay (z-10) */}
      {gradientOverlay && (
        <div className={clsx('absolute inset-0 z-10', gradientOverlay)}></div>
      )}
    </>
  )
}
