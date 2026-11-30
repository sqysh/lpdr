'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useThemeStore } from 'stores/theme.store'

const PRINTS = 8
const STEP = 0.28 // seconds between paw prints
const PRINT_LIFE = 2.2 // how long each print stays before it has fully faded

function PawPrint({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="12" cy="15.5" rx="5" ry="4.2" />
      <circle cx="6.2" cy="9.6" r="2" />
      <circle cx="9.8" cy="5.9" r="2.1" />
      <circle cx="14.2" cy="5.9" r="2.1" />
      <circle cx="17.8" cy="9.6" r="2" />
    </svg>
  )
}

export const LPDRLogo = () => {
  const isDark = useThemeStore((s) => s.isDark)
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })

  // Each theme stays inside its own brand colors: cyan/teal on light, violet/pink on dark
  const gradient = isDark
    ? 'linear-gradient(135deg, #a78bfa, #f472b6, #a78bfa, #c084fc)'
    : 'linear-gradient(135deg, #0891b2, #0d9488, #0284c7, #0e7490)'

  // With reduced motion everything starts in its final state
  const initial = reduceMotion ? false : 'hidden'

  return (
    <div ref={ref} className="bg-bg-light dark:bg-bg-dark overflow-hidden" aria-label="Little Paws Dachshund Rescue">
      <style>{`

        .logo-gradient {
          background: ${gradient};
          background-size: 300% 300%;
          animation: gradient-shift 6s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      <motion.div
        initial={initial}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-260 1200:max-w-300 mx-auto w-full px-4 xs:px-5 sm:px-6 py-10 sm:py-20 1200:py-35.5 flex flex-col justify-center"
      >
        <div className="inline-flex flex-col mx-auto">
          {/* Row 1 — "Little" slides in, then "Paws" springs up with a little overshoot */}
          <div className="flex items-baseline" aria-hidden="true">
            <motion.span
              variants={{ hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
              className="inline-block logo-gradient font-quicksand font-light text-[2.5rem] 620:text-[5rem] 768:text-[7rem] 1000:text-[9rem] 1200:text-[12rem] tracking-tight"
            >
              Little
            </motion.span>
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 80, rotate: -8, scale: 0.85 },
                show: { opacity: 1, y: 0, rotate: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 14, delay: 0.25 } }
              }}
              // A quick wag when pointed at
              whileHover={reduceMotion ? undefined : { rotate: [0, -5, 4, -2, 0], transition: { duration: 0.6 } }}
              className="inline-block origin-bottom logo-gradient font-quicksand font-black text-[5rem] 620:text-[9rem] 768:text-[13rem] 1000:text-[16rem] 1200:text-[19rem] tracking-tighter pr-4"
            >
              Paws
            </motion.span>
          </div>

          {/* Row 2 — right-aligned to Paws, wiped in left to right */}
          <div className="flex justify-end" aria-hidden="true">
            <motion.span
              variants={{
                hidden: { clipPath: 'inset(0 100% 0 0)' },
                show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: 0.6 } }
              }}
              className="inline-block logo-gradient font-nunito font-bold 968:font-normal text-[1rem] 620:text-[1.5rem] 768:text-[2rem] 968:text-[2.5rem] 1000:text-[3rem] mr-4 -mt-7 620:-mt-12 768:-mt-18 968:-mt-20 1000:-mt-22 1150:-mt-26 whitespace-nowrap"
            >
              Dachshund Rescue
            </motion.span>
          </div>

          {/* A trail of paw prints walking left to right under the name, stepping high and low like a real
              gait. Each print fades behind the next; it only walks while the logo is on screen */}
          {!reduceMotion && (
            <div className="flex justify-between mt-4 620:mt-6 768:mt-8 px-2 text-primary-light dark:text-primary-dark" aria-hidden="true">
              {Array.from({ length: PRINTS }, (_, i) => (
                <motion.span
                  key={i}
                  className={`block ${i % 2 ? 'translate-y-1/2' : '-translate-y-1/2'}`}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: [0, 0.7, 0.7, 0] } : { opacity: 0 }}
                  transition={
                    inView
                      ? {
                          duration: PRINT_LIFE,
                          times: [0, 0.12, 0.6, 1],
                          delay: 1.2 + i * STEP,
                          repeat: Infinity,
                          // Every print shares one cycle length, so the whole walk restarts in step after a short pause
                          repeatDelay: PRINTS * STEP
                        }
                      : { duration: 0.3 }
                  }
                >
                  <PawPrint className="w-4 h-4 620:w-6 620:h-6 768:w-8 768:h-8 1000:w-10 1000:h-10 rotate-90" />
                </motion.span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
