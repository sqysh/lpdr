import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ComponentPropsWithoutRef } from 'react'

type ArrowLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'outline' | 'solid'
} & Omit<ComponentPropsWithoutRef<typeof Link>, 'href'>

export function ArrowLink({ href, children, variant = 'outline', className = '', ...props }: ArrowLinkProps) {
  const base =
    'group inline-flex items-center gap-2 px-8 py-3 text-sm font-semibold font-nunito tracking-wide ' +
    'transition-all duration-200 ease-out ' +
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light dark:focus-visible:ring-primary-dark ' +
    'motion-reduce:transition-none motion-reduce:active:scale-100'

  const variants = {
    // Both bring their own lift and press
    outline: 'btn-outline',
    solid: 'btn-cta'
  }

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      <ArrowRight
        className="w-4 h-4 transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-1 group-active:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  )
}
