import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SLIDES } from 'lib/constants/home.constants'
import { AuctionCountdown } from './AuctionCountdown'
import { HeroAuction } from './Hero'
import { BAR_BUTTON, CarouselPauseButton } from './CarouselPauseButton'

export function HeroMobileBar({
  hasEvent,
  current,
  goTo,
  goPrev,
  goNext,
  auction,
  stopped,
  onToggleStopped
}: {
  hasEvent: boolean
  current: number
  goTo: (i: number) => void
  goPrev: () => void
  goNext: () => void
  auction: HeroAuction
  stopped: boolean
  onToggleStopped: () => void
}) {
  return (
    <div className="968:hidden">
      {/* Thin horizontal countdown */}
      {hasEvent && (
        <div className="border-b border-white/10">
          <AuctionCountdown auction={auction} variant="horizontal" />
        </div>
      )}

      {/* Pause / dots / arrows. Every control is a 44px target, Apple's minimum for touch. An unfolded phone
          turned sideways gets HeroGlassRail down the left edge instead */}
      <div className="flex 768:short:hidden 968:short:flex items-center justify-between gap-2 px-3 min-[400px]:px-4 py-2 short:py-0.5 short:pl-[max(1.75rem,env(safe-area-inset-left))] short:pr-[max(1.75rem,env(safe-area-inset-right))]">
        <CarouselPauseButton stopped={stopped} onToggle={onToggleStopped} className="w-11 h-11" />

        <div className="flex items-center" aria-label="Slides">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-current={i === current ? 'true' : undefined}
              aria-label={`Slide ${i + 1} of ${SLIDES.length}`}
              onClick={() => goTo(i)}
              className="group w-9 h-11 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:focus-visible:ring-primary-dark"
            >
              {/* The current slide stretches into a bar, so position reads at a glance without a counter */}
              <span
                aria-hidden="true"
                className={`h-2 transition-all duration-300 ${
                  i === current ? 'w-6 bg-cyan-400 dark:bg-primary-dark' : 'w-2 bg-white/35 group-hover:bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={goPrev} aria-label="Previous slide" className={`${BAR_BUTTON} w-11 h-11`}>
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={goNext} aria-label="Next slide" className={`${BAR_BUTTON} w-11 h-11`}>
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
