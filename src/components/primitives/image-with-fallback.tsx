'use client'

import clsx from 'clsx'
import Image, { ImageProps } from 'next/image'
import { useMemo, useRef, useState } from 'react'

import { createCloudinaryFillLoader } from '@/lib/cloudinary-loader'

interface ImageWithFallbackProps extends Omit<ImageProps, 'onLoad'> {
  fallbackSrc: string
  onLoad?: () => void
  /**
   * Ask Cloudinary for a center crop with this aspect ratio (e.g. '16:9'). Use it for
   * `object-cover` images in a box with that ratio, so `sizes` can describe the box width.
   * A string instead of a `loader` function so Server Components can pass it.
   */
  cropAspectRatio?: string
}

const ImageWithFallback = (props: ImageWithFallbackProps) => {
  const { src, fallbackSrc, alt, className, onLoad, cropAspectRatio, ...rest } = props

  const cropLoader = useMemo(
    () => (cropAspectRatio ? createCloudinaryFillLoader(cropAspectRatio) : undefined),
    [cropAspectRatio],
  )

  const [imgSrc, setImgSrc] = useState(src)
  const [isLoading, setIsLoading] = useState(true)

  // Reset state during render when src changes (avoids extra re-render from useEffect)
  const prevSrc = useRef(src)
  if (prevSrc.current !== src) {
    prevSrc.current = src
    setImgSrc(src)
    setIsLoading(true)
  }

  const handleLoad = () => {
    setIsLoading(false)
    onLoad?.()
  }

  return (
    <Image
      {...rest}
      loader={cropLoader ?? rest.loader}
      alt={alt}
      src={imgSrc}
      className={clsx(
        'transition-all duration-300',
        isLoading && 'bg-softGrey animate-pulse',
        imgSrc === fallbackSrc && 'object-cover!',
        className,
      )}
      onLoad={handleLoad}
      onError={() => {
        setImgSrc(fallbackSrc)
        setIsLoading(false)
      }}
    />
  )
}

export default ImageWithFallback
