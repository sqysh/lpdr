'use client'

import Link from 'next/link'
import { Heart, LayoutDashboard, LogIn, Menu, User } from 'lucide-react'
import GoogleTranslate from './GoogleTranslate'
import { NavDropdown } from './NavDropdown'
import { mainNavigationLinks } from 'lib/constants/navigation.constants'
import { useScrollDirection } from 'lib/hooks/useScrollDirection.hook'
import Picture from 'components/_common/Picture'
import { useNavigationStore } from 'stores/navigation.store'
import { useCartStore } from 'stores/cart.store'
import { useModalsStore } from 'stores/modals.store'
import { LinkBody } from 'components/_common/LinkBody'
import { CartLinkContent } from './CartLinkContent'
import { Role } from '@prisma/client'
import { useEffect, useRef } from 'react'
import { INBOX } from 'lib/constants/email.constants'

const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light dark:focus-visible:ring-primary-dark'

const topBarLink =
  'text-on-dark text-[10px] font-mono tracking-tag uppercase hover:text-primary-light dark:hover:text-primary-dark transition-colors'

const infoText = 'text-on-dark text-[10px] font-mono tracking-tag uppercase'

const burger = `text-on-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors ${focusRing} rounded p-1`

const cartLink = `relative inline-flex items-center ${focusRing} rounded p-1`

const donateButton =
  // The header is charcoal on light, so the block is a light cyan there instead of btn-cta's charcoal
  'group btn-cta [--cta-block:#67e8f9] inline-flex items-center justify-center font-mono uppercase whitespace-nowrap focus-visible:ring-white'

export function HeaderClient({
  hasActiveFee,
  isAuthed,
  userRole,
  memorialsEnabled
}: {
  hasActiveFee: boolean
  isAuthed: boolean
  userRole?: Role | null
  memorialsEnabled: boolean
}) {
  const headerRef = useRef<HTMLDivElement>(null)
  const { hidden } = useScrollDirection()
  const mobileNavOpen = useNavigationStore((s) => s.mobileNavOpen)
  const openMobileNav = useNavigationStore((s) => s.openMobileNav)
  const openContact = useModalsStore((s) => s.openContact)
  const items = useCartStore((s) => s.items)

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const cartLabel = `View shopping cart${totalItems > 0 ? ` — ${totalItems} item${totalItems !== 1 ? 's' : ''}` : ''}`

  const isStaff = userRole === 'ADMIN' || userRole === 'SUPER_USER'

  // Only named staff roles get the dashboard; anyone else signed in, including a role added later, gets My Pack
  const account = !isAuthed
    ? { href: '/auth/login', label: 'Sign in', icon: LogIn }
    : isStaff
      ? { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard }
      : { href: '/my-pack', label: 'My Pack', icon: User }

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const root = document.documentElement
    root.style.setProperty(
      '--header-offset',
      hidden ? 'var(--staging-bar-height, 0px)' : `calc(var(--staging-bar-height, 0px) + ${el.offsetHeight}px)`
    )
    return () => {
      root.style.removeProperty('--header-offset')
    }
  }, [hidden])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-9999 focus:px-4 focus:py-2 focus:bg-primary-light dark:focus:bg-primary-dark focus:text-white focus:font-semibold focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Whole header — slides up on scroll-down via CSS transform */}
      <div
        ref={headerRef}
        className={`sticky top-(--staging-bar-height,0px) z-50 w-full transition-transform duration-300 ease-out ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        {/* ── Top Bar (desktop/tablet only) ── */}
        {/* A sideways phone is sm-wide but too short for this bar plus the desktop nav (134px), so it gets
            the 64px phone header instead */}
        <header
          role="banner"
          className="hidden sm:block sm:short:hidden pr-3.25 1336:pr-0 w-full mx-auto bg-topbar-light dark:bg-topbar-dark relative z-100 h-11"
        >
          <div className="max-w-334 mx-auto flex items-center justify-between h-11">
            <div className="flex items-center space-x-4 lg:space-x-10">
              <GoogleTranslate />
              <address
                className="hidden sm:flex items-center space-x-4 lg:space-x-6 not-italic"
                aria-label="Contact and organizational information"
              >
                <button
                  type="button"
                  onClick={openContact}
                  aria-label={`Email us at ${INBOX.general}`}
                  className={`${topBarLink} hover:underline ${focusRing} rounded`}
                >
                  {INBOX.general}
                </button>
                <span className={`hidden md:inline ${infoText}`}>P.O. Box 108 · Brookfield, CT 06804</span>
                <span className={`hidden lg:inline ${infoText}`}>EIN 46-3079501</span>
              </address>
            </div>

            <nav aria-label="Utility navigation">
              <ul className="flex items-center space-x-6 list-none">
                <li>
                  <Link href="/cart" aria-label={cartLabel} className={cartLink}>
                    <CartLinkContent totalItems={totalItems} />
                  </Link>
                </li>
                <li>
                  <Link
                    href={account.href}
                    className={`inline-flex items-center gap-1.5 ${topBarLink} tracking-eyebrow whitespace-nowrap ${focusRing} rounded`}
                  >
                    <LinkBody icon={<account.icon className="w-3 h-3" aria-hidden="true" />} label={account.label} />
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* ── Mobile nav: burger / logo / cart + donate ── */}
        <nav aria-label="Main navigation" className="sm:hidden sm:short:block bg-navbar-light dark:bg-navbar-dark relative z-40 h-16 short:h-12 px-4 short:pl-[max(1.75rem,env(safe-area-inset-left))] short:pr-[max(1.75rem,env(safe-area-inset-right))]">
          <div className="grid grid-cols-3 items-center h-full">
            <div className="flex justify-start">
              <button
                type="button"
                onClick={openMobileNav}
                className={burger}
                aria-label="Open navigation menu"
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-navigation"
              >
                <Menu className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex justify-center">
              <Link href="/" aria-label="Little Paws Dachshund Rescue - Home" className={focusRing}>
                <Picture
                  src="/images/logos/logo.png"
                  alt="Little Paws Dachshund Rescue"
                  className="block w-auto h-11 short:h-9 hover:opacity-80 transition-opacity"
                  priority
                />
              </Link>
            </div>

            <div className="flex justify-end items-center gap-3">
              <Link href="/cart" aria-label={cartLabel} className={cartLink}>
                <CartLinkContent totalItems={totalItems} />
              </Link>

              <Link
                href="/donate"
                aria-label="Donate to Little Paws Dachshund Rescue today"
                className={`${donateButton} px-3 py-2 text-[9px] tracking-tag`}
              >
                Donate
              </Link>
            </div>
          </div>
        </nav>

        {/* ── Desktop nav (sm and up) ── */}
        <nav
          aria-label="Main navigation"
          className="hidden sm:flex sm:short:hidden px-3.25 w-full mx-auto bg-navbar-light dark:bg-navbar-dark z-50 flex-col justify-center transition-[height] duration-300 ease-out h-22.5"
        >
          <div className="max-w-334 mx-auto w-full flex items-center justify-between relative">
            <div className="flex items-center gap-x-10">
              <Link href="/" aria-label="Little Paws Dachshund Rescue - Home" className={focusRing}>
                <div className="flex items-center space-x-3 origin-left transition-transform duration-300 ease-out">
                  <div className="overflow-hidden flex items-center justify-center transition-[height] duration-300 ease-out h-16">
                    <Picture
                      src="/images/logos/logo.png"
                      alt="Little Paws Dachshund Rescue"
                      className="block w-auto h-full cursor-pointer hover:opacity-80 transition-opacity"
                      priority
                    />
                  </div>
                </div>
              </Link>
              <button
                type="button"
                onClick={openMobileNav}
                className={`block xl:hidden ${burger}`}
                aria-label="Open navigation menu"
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-navigation"
              >
                <Menu className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Section navigation">
              <ul className="flex items-center space-x-6 list-none">
                {mainNavigationLinks(hasActiveFee, memorialsEnabled).map((section) => (
                  <NavDropdown key={section.title} section={section} />
                ))}
              </ul>
            </nav>

            {/* Lifts off its block like the site's other main buttons; the heart beats while hovered */}
            <Link
              href="/donate"
              aria-label="Donate to Little Paws Dachshund Rescue today"
              className={`${donateButton} gap-2 px-6 py-3 text-[10px] tracking-eyebrow focus-visible:ring-offset-navbar-light dark:focus-visible:ring-offset-navbar-dark`}
            >
              <LinkBody
                label="Donate"
                spinnerClass="w-3.5 h-3.5"
                icon={<Heart className="w-3.5 h-3.5 fill-current motion-safe:group-hover:animate-[heartbeat_1.2s_ease-in-out_infinite]" aria-hidden="true" />}
              />
            </Link>
          </div>
        </nav>
      </div>
    </>
  )
}
