import Image from 'next/image'
import { FC, memo, MouseEventHandler, ReactEventHandler } from 'react'

interface PictureProps {
  src: string
  alt?: string
  className?: string
  priority?: boolean
  onClick?: MouseEventHandler<HTMLImageElement>
  onError?: ReactEventHandler<HTMLImageElement>
  width?: number
  height?: number
  sizes?: string
  role?: string
  decorative?: boolean
  style?: any
  unoptimized?: boolean
}

const Picture: FC<PictureProps> = ({
  src,
  alt,
  className,
  priority = false,
  onClick,
  onError,
  width,
  height,
  sizes = '100vw',
  role,
  decorative = false,
  style,
  unoptimized
}) => {
  // The site's own images (public/) go through Next's optimizer: resized to the screen and served as
  // AVIF/WebP instead of multi-MB originals. Remote images stay as they are unless a caller opts in, since
  // the optimizer only accepts hosts listed in next.config and each one counts toward Vercel's image quota
  const skipOptimizer = unoptimized ?? !(src || '/').startsWith('/')
  const resolvedAlt = decorative ? '' : (alt ?? 'Little Paws Dachshund Rescue')
  const ariaHidden = decorative ? true : undefined

  return (
    <Image
      onClick={onClick}
      onError={onError}
      src={src || '/images/no-img.jpg'}
      alt={resolvedAlt}
      width={width || 1}
      height={height || 1}
      className={className}
      priority={priority}
      loading={priority ? 'eager' : 'lazy'}
      sizes={sizes}
      unoptimized={skipOptimizer}
      role={role}
      aria-hidden={ariaHidden}
      style={style}
    />
  )
}

export default memo(Picture)
