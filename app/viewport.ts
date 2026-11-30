import { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: [
    // Matches the header (navbar-light / navbar-dark), so Safari's toolbars blend into it
    { media: '(prefers-color-scheme: light)', color: '#292e34' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0f1a' }
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover'
}
