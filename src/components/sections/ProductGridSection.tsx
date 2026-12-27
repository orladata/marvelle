import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ProductGrid } from '@/components/product/ProductGrid'
import type { ProductGridSectionData } from '@/lib/sanity/types'
import { getCollectionByHandle } from '@/lib/shopify/queries'

export async function ProductGridSection({
  section,
}: {
  section: ProductGridSectionData
}) {
  const collection = await getCollectionByHandle(section.collectionHandle)
  if (!collection || collection.products.length === 0) return null

  const products = collection.products.slice(0, section.limit)
  const headingId = section.title ? `section-${section._key}` : undefined

  return (
    <section
      aria-labelledby={headingId}
      aria-label={headingId ? undefined : 'Featured products'}
      className="mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-10">
        <div className="flex max-w-[560px] flex-col gap-2">
          {section.title && (
            <h2
              id={headingId}
              className="text-balance text-2xl font-medium tracking-tight lg:text-3xl"
            >
              {section.title}
            </h2>
          )}
          {section.subtitle && (
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {section.subtitle}
            </p>
          )}
        </div>
        {section.cta && (
          <Link
            href={section.cta.href}
            className="eyebrow group inline-flex h-11 items-center gap-2 text-foreground underline decoration-muted-foreground underline-offset-[6px] transition-colors duration-150 ease-editorial hover:decoration-foreground"
          >
            {section.cta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5"
              strokeWidth={1.25}
            />
          </Link>
        )}
      </div>

      <ProductGrid products={products} priorityCount={2} />
    </section>
  )
}
