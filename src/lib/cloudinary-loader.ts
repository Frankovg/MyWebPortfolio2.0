type LoaderProps = {
  src: string
  width: number
  quality?: number
}

// Cloudinary resize mode: either keep the original aspect ratio (limit) or crop
// to a fixed aspect ratio from the center (lfill: fill without upscaling).
type CloudinaryCrop = { mode: 'limit' } | { mode: 'lfill'; aspectRatio: string }

function buildImageUrl(
  { src, width, quality }: LoaderProps,
  crop: CloudinaryCrop = { mode: 'limit' },
): string {
  if (src.includes('res.cloudinary.com') && src.includes('/upload/')) {
    const [base, rest] = src.split('/upload/')
    const cropParams = crop.mode === 'lfill' ? ['c_lfill', `ar_${crop.aspectRatio}`] : ['c_limit']
    const params = ['f_auto', ...cropParams, `w_${width}`, `q_${quality ?? 'auto'}`].join(',')
    return `${base}/upload/${params}/${rest}`
  }

  // Local assets (/_next/static/media/*, /public/*): keep URL but encode width
  // so Next's loader contract is satisfied. The query is ignored by the file
  // server but lets the browser cache per variant naturally.
  if (src.startsWith('/')) {
    const sep = src.includes('?') ? '&' : '?'
    return `${src}${sep}w=${width}&q=${quality ?? 75}`
  }

  return src
}

export default function cloudinaryLoader(props: LoaderProps): string {
  return buildImageUrl(props)
}

/**
 * Loader for images rendered with `object-cover` in a box with a fixed aspect ratio.
 * Cloudinary crops the image to that ratio, so `sizes` can describe the box width:
 * without the crop, a wide image scaled to cover the box needs far more pixels than
 * the box width and looks blurry.
 */
export function createCloudinaryFillLoader(aspectRatio: string) {
  return (props: LoaderProps) => buildImageUrl(props, { mode: 'lfill', aspectRatio })
}
