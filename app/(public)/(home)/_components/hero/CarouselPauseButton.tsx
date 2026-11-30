import { Pause, Play } from 'lucide-react'

// Both slide bars sit on the navbar charcoal in either theme, so the colors are the on-dark set, not the page's
export const BAR_BUTTON =
  'shrink-0 flex items-center justify-center border border-white/20 text-on-dark hover:border-cyan-400 hover:text-white active:bg-white/10 dark:hover:border-primary-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:focus-visible:ring-primary-dark'

export function CarouselPauseButton({
  stopped,
  onToggle,
  className = 'w-8 h-8'
}: {
  stopped: boolean
  onToggle: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}
      className={`${BAR_BUTTON} ${className}`}
    >
      {stopped ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
    </button>
  )
}
