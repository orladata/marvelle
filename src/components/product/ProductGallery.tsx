import Image from 'next/image'
import type { ProductImage } from '@/lib/shopify/types'

export function ProductGallery({
  images,
  title,
}: {
  images: ProductImage[]
  title: string
}) {
  if (images.length === 0) {
    return <div aria-hidden="true" className="aspect-[4/5] w-full bg-surface" />
  }

  return (
    <div
      role="group"
      aria-label={`${title} gallery`}
      className="no-scrollbar flex snap-x snap-mandatory gap-0 overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-2 lg:overflow-visible"
    >
      {images.map((image, index) => (
        <figure
          key={`${image.url}-${index}`}
          className="relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-surface lg:w-auto"
        >
          <Image
            src={image.url}
            alt={image.altText || `${title} — image ${index + 1}`}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 36vw, 100vw"
            className="object-cover"
          />
        </figure>
      ))}
    </div>
  )
}
