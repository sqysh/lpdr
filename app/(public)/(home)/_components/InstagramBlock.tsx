'use client'

import Picture from 'components/_common/Picture'

const INSTAGRAM_URL = 'https://www.instagram.com/littlepawsdr'

const INSTA_PHOTOS = [
  {
    src: '/images/instagram/insta-1.jpg',
    objectPosition: 'object-top'
  },
  {
    src: '/images/instagram/insta-2.jpg',
    objectPosition: 'object-center'
  },
  {
    src: '/images/instagram/insta-3.jpg',
    objectPosition: 'object-top'
  },
  {
    src: '/images/instagram/insta-4.jpg',
    objectPosition: 'object-center'
  },
  {
    src: '/images/instagram/insta-5.jpg',
    objectPosition: 'object-bottom'
  }
]

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

export default function InstagramBlock() {
  return (
    <section aria-labelledby="instagram-heading" className="w-full bg-bg-light dark:bg-bg-dark px-4 xs:px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="max-w-300 mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3" aria-hidden="true">
              <div className="w-6 sm:w-8 h-px bg-primary-light dark:bg-primary-dark" />
              <p className="text-[10px] sm:text-xs font-mono tracking-eyebrow uppercase text-muted-light dark:text-muted-dark">Instagram</p>
            </div>
            <h2
              id="instagram-heading"
              className="font-quicksand leading-tight text-text-light dark:text-text-dark"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
            >
              <span className="font-black block">FOLLOW</span>
              <span className="font-light">OUR JOURNEY</span>
            </h2>
            <p className="mt-2 text-sm text-muted-light dark:text-muted-dark max-w-md leading-relaxed">
              Rescues, foster updates and happy tails from{' '}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-primary-light dark:text-primary-dark hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light dark:focus-visible:ring-primary-dark"
              >
                @littlepawsdr
              </a>
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-start sm:self-auto shrink-0 px-6 py-3 group btn-outline text-xs font-mono tracking-eyebrow uppercase"
          >
            <InstagramIcon className="w-4 h-4" />
            Follow us
          </a>
        </div>

        {/* Profile-style grid: the first photo is featured. Phones get it wide over a 2x2; from 620px it
            sits square beside the other four, filling a 4x2 grid exactly */}
        <ul aria-label="Recent photos from our Instagram" className="grid grid-cols-2 620:grid-cols-4 gap-1">
          {INSTA_PHOTOS.map((photo, i) => (
            <li
              key={photo.src}
              className={i === 0 ? 'col-span-2 aspect-16/10 620:row-span-2 620:aspect-square' : 'aspect-square'}
            >
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Photo ${i + 1} of ${INSTA_PHOTOS.length}, view on Instagram`}
                className="group relative block w-full h-full overflow-hidden bg-surface-light dark:bg-surface-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary-light dark:focus-visible:ring-primary-dark"
              >
                <Picture
                  priority={false}
                  src={photo.src}
                  alt=""
                  sizes={i === 0 ? '(min-width: 1200px) 600px, (min-width: 620px) 50vw, 100vw' : '(min-width: 1200px) 300px, (min-width: 620px) 25vw, 50vw'}
                  className={`absolute inset-0 w-full h-full object-cover ${photo.objectPosition} transition-transform duration-700 group-hover:scale-105`}
                />

                {/* Darkens on hover with the icon centered, the way Instagram's own grid reads */}
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/35 group-focus-visible:bg-black/35 transition-colors duration-300"
                  aria-hidden="true"
                >
                  <InstagramIcon className="w-7 h-7 text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 transition-all duration-300" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
