'use client'

import { ReactNode, Suspense, useState } from 'react'
import dynamic from 'next/dynamic'
import type { Stripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { usePathname, useSelectedLayoutSegments } from 'next/navigation'
import Footer from 'components/layout/footer/Footer'
import { CartBar } from './(public)/cart/_components/CartBar'
import { CartToast } from './(public)/cart/_components/CartToast'
import { AuthRedirectWatcher } from 'components/layout/AuthRedirectWatcher'
import { CookieConsentBanner } from 'components/layout/CookieConsentBanner'
import { FixedDonateTab } from 'components/layout/FixedDonateTab'
import PublicContactModal from './(public)/(home)/_components/PublicContactModal'
import { HIDDEN_PATHS } from 'lib/constants/navigation.constants'
import { getStripe } from 'lib/stripe/stripe-promise'
import { useConfettiStore } from 'stores/confetti.store'
import { useSyncTheme } from 'stores/theme.store'
import { MotionConfig } from 'framer-motion'
import { NamePrompt } from 'components/features/auth/NamePrompt'

// three.js is over half the layout's JS and only celebrates a payment or bid, so it loads on first use
const Confetti3D = dynamic(() => import('components/_common/Confetti3D').then((m) => m.Confetti3D), { ssr: false })

function LazyConfetti() {
  const wanted = useConfettiStore((s) => s.isActive || s.burstTrigger > 0)
  const [armed, setArmed] = useState(false)
  // Latched while rendering rather than in an effect. Once mounted it stays, and it plays whatever was
  // triggered as soon as its scene is ready
  if (wanted && !armed) setArmed(true)
  return armed ? <Confetti3D /> : null
}

// Every form that takes a card lives under one of these. Stripe.js loads the first time one is visited and
// then stays, since <Elements> may only go from no Stripe to Stripe once
const STRIPE_PATHS = [
  '/checkout',
  '/donate',
  '/adopt',
  '/subscriptions',
  '/rainbow-bridge/remember',
  '/auctions',
  '/my-pack',
  '/admin/transactions'
]

interface Props {
  children: ReactNode
  header: ReactNode
  navDrawer: ReactNode
}

export function RootLayoutWrapper({ children, header, navDrawer }: Props) {
  const segments = useSelectedLayoutSegments()
  const isNotFound = segments[0] === '__DEFAULT__' || segments.includes('/_not-found')
  const pathname = usePathname()
  const isHidden = HIDDEN_PATHS.some((path) => pathname.startsWith(path)) || isNotFound

  useSyncTheme()

  const [stripe, setStripe] = useState<Promise<Stripe | null> | null>(null)
  // Latched while rendering, browser only (getStripe injects a script). Once set it never goes back to null
  if (!stripe && typeof window !== 'undefined' && STRIPE_PATHS.some((path) => pathname.startsWith(path))) {
    setStripe(getStripe())
  }

  return (
    <MotionConfig reducedMotion="user">
      <Elements stripe={stripe}>
        <Suspense fallback={null}>
          <AuthRedirectWatcher />
        </Suspense>
        <CookieConsentBanner />
        <NamePrompt />
        <FixedDonateTab />
        <LazyConfetti />
        <CartBar />
        <CartToast />
        <PublicContactModal />
        <Suspense fallback={null}>{navDrawer}</Suspense>
        {!isHidden && header}
        {children}
        {!isHidden && <Footer />}
      </Elements>
    </MotionConfig>
  )
}
