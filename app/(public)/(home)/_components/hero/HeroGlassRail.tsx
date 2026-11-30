import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { SLIDES } from 'lib/constants/home.constants'

// Apple-style liquid glass: clear, not tinted. A strong blur and saturation lift what's behind it, a bright
// rim and top highlight catch the light, and a soft inner glow and drop shadow give it thickness
const GLASS =
  'flex flex-col items-center rounded-full p-1 backdrop-blur-2xl backdrop-saturate-[1.8] ' +
  'bg-linear-to-b from-white/50 via-white/20 to-white/30 border border-white/70 ' +
  'shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(255,255,255,0.35),inset_0_0_14px_rgba(255,255,255,0.35),0_10px_30px_rgba(0,0,0,0.14)] ' +
  'dark:from-white/20 dark:via-white/5 dark:to-white/10 dark:border-white/25 ' +
  'dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_0_14px_rgba(255,255,255,0.08),0_10px_30px_rgba(0,0,0,0.4)]'

const GLASS_BUTTON =
  'w-11 h-11 rounded-full flex items-center justify-center text-text-light dark:text-white ' +
  'hover:bg-white/45 dark:hover:bg-white/15 active:scale-90 transition-[background-color,scale] duration-150 ' +
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light dark:focus-visible:ring-primary-dark'

type Props = {
  current: number
  goTo: (i: number) => void
  goPrev: () => void
  goNext: () => void
  stopped: boolean
  onToggleStopped: () => void
}

/** The slide controls as a vertical glass rail down the hero's left edge, for an unfolded phone turned sideways */
export function HeroGlassRail({ current, goTo, goPrev, goNext, stopped, onToggleStopped }: Props) {
  return (
    <div className="hidden 768:short:flex 968:short:hidden absolute z-20 top-1/2 -translate-y-1/2 left-[max(1.75rem,env(safe-area-inset-left))] flex-col items-center gap-3">
      <div className={GLASS}>
        <button type="button" onClick={onToggleStopped} aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'} className={GLASS_BUTTON}>
          {stopped ? <Play className="w-4 h-4 fill-current" aria-hidden="true" /> : <Pause className="w-4 h-4 fill-current" aria-hidden="true" />}
        </button>
      </div>

      <div className={`${GLASS} py-2`} aria-label="Slides">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-current={i === current ? 'true' : undefined}
            aria-label={`Slide ${i + 1} of ${SLIDES.length}`}
            onClick={() => goTo(i)}
            className="group w-11 h-9 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light dark:focus-visible:ring-primary-dark"
          >
            {/* Vertical now, so the current slide stretches tall instead of wide */}
            <span
              aria-hidden="true"
              className={`w-2 rounded-full transition-all duration-300 ${
                i === current
                  ? 'h-6 bg-primary-light dark:bg-primary-dark'
                  : 'h-2 bg-text-light/30 group-hover:bg-text-light/55 dark:bg-white/40 dark:group-hover:bg-white/70'
              }`}
            />
          </button>
        ))}
      </div>

      <div className={GLASS}>
        <button type="button" onClick={goPrev} aria-label="Previous slide" className={GLASS_BUTTON}>
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={goNext} aria-label="Next slide" className={GLASS_BUTTON}>
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
