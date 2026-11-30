import { LinkBody } from 'components/_common/LinkBody'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

type Props = {
  slide: { heading: string; subheading: string; primaryCta: { href: string; label: string } }
  index: number
  total: number
}

export function SlideContent({ slide, index, total }: Props) {
  const words = slide.heading.split(' ')

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      // Sideways phones have no spare height, so the top padding just clears the 48px header the hero
      // slides under, and the content centers in what's left above the slide bar. When the glass rail runs
      // down the left edge, the left padding keeps the text 104px clear of the screen edge (the 720px column's
      // own margin usually does that already). Side padding stays on until 768px, where the 720px column
      // starts leaving its own margin; before that (an unfolded phone upright) the text would touch the edge
      className="flex flex-1 items-center py-8 sm:py-16 short:pt-12 short:pb-0 px-4 sm:px-6 768:px-0 768:short:pl-[max(0px,calc(6.5rem_-_(100vw_-_45rem)/2))]"
    >
      <div className="w-full">
        {/* One heading, styled as two lines, so it's announced as the single sentence it is. The svh caps
            keep it from filling a phone or foldable turned sideways, where width outruns height */}
        <h1 className="font-quicksand tracking-tighter leading-none m-0 mb-4 sm:mb-6 short:mb-3">
          <span className="block font-light text-muted-light dark:text-on-dark" style={{ fontSize: 'clamp(1.125rem, min(5vw, 7svh), 60px)' }}>
            {words.slice(0, 3).join(' ')}
          </span>{' '}
          <span className="block font-bold text-text-light dark:text-text-dark" style={{ fontSize: 'clamp(1.75rem, min(9vw, 12svh), 100px)' }}>
            {words.slice(3).join(' ')}
          </span>
        </h1>

        <p
          className="mb-5 sm:mb-8 short:mb-4 short:line-clamp-2 leading-relaxed text-muted-light dark:text-muted-dark font-nunito max-w-xl"
          style={{ fontSize: 'clamp(0.9375rem, 2vw, 1.0625rem)' }}
        >
          {slide.subheading}
        </p>

        <div className="flex flex-wrap gap-3">
          <Link href={slide.primaryCta.href} className="group btn-cta inline-flex items-center justify-center gap-2.5 min-h-11 px-6 py-3.5 text-[11px] font-mono tracking-eyebrow uppercase">
            <LinkBody
              iconAfter
              spinnerClass="w-3.5 h-3.5"
              label={slide.primaryCta.label}
              icon={<ArrowRight className="w-3.5 h-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />}
            />
          </Link>
        </div>
      </div>
    </div>
  )
}
