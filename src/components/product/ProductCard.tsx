'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/components/cart/CartProvider'
import { formatMoney } from '@/lib/format'
import type { Product } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'

const quickAddClass =
  'eyebrow h-11 items-center justify-center border transition-colors duration-150 ease-editorial disabled:cursor-not-allowed disabled:opacity-40'

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product
  priority?: boolean
}) {
  const { addItem, addingVariantId } = useCart()

  const primaryImage = product.featuredImage ?? product.images[0] ?? null
  const secondaryImage = product.images[1] ?? null
  const quickAddVariant = product.variants.find((variant) => variant.availableForSale) ?? null
  const isNew = product.tags.includes('new')
  const soldOut = !product.availableForSale
  const isAdding = quickAddVariant ? addingVariantId === quickAddVariant.id : false
  const priceVaries =
    product.priceRange.minVariantPrice.amount !== product.priceRange.maxVariantPrice.amount
  const href = `/product/${product.handle}`

  const handleQuickAdd = () => {
    if (quickAddVariant) void addItem(quickAddVariant.id)
  }

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 block">
          {primaryImage && (
            <Image
              src={primaryImage.url}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-opacity duration-200 ease-editorial lg:group-hover:opacity-0"
            />
          )}
          {secondaryImage && (
            <Image
              src={secondaryImage.url}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover opacity-0 transition-opacity duration-200 ease-editorial lg:group-hover:opacity-100"
            />
          )}
        </Link>

        {isNew && !soldOut && (
          <span className="eyebrow pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 bg-background px-2 py-1.5 text-[10px] text-foreground">
            <span aria-hidden="true" className="size-1.5 bg-foreground" />
            New
          </span>
        )}

        {/* Desktop quick-add reveals on hover or keyboard focus */}
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={soldOut || isAdding}
          aria-label={
            soldOut ? `${product.title} is sold out` : `Quick add ${product.title} to bag`
          }
          className={cn(
            quickAddClass,
            'absolute inset-x-3 bottom-3 hidden border-foreground bg-background uppercase text-foreground opacity-0 transition-opacity duration-200 ease-editorial hover:bg-foreground hover:text-background focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 lg:flex',
          )}
        >
          {soldOut ? 'Sold out' : isAdding ? 'Adding…' : 'Quick add'}
        </button>
      </div>

      <div className="mt-3 flex flex-col">
        <Link
          href={href}
          className="eyebrow flex min-h-11 items-center text-balance text-foreground transition-colors duration-150 ease-editorial hover:text-muted-foreground"
        >
          {product.title}
        </Link>
        <p className="text-xs tabular-nums text-muted-foreground">
          {soldOut
            ? 'Sold out'
            : `${priceVaries ? 'From ' : ''}${formatMoney(product.priceRange.minVariantPrice)}`}
        </p>
      </div>

      {/* Mobile quick-add: always visible, 44px target */}
      <button
        type="button"
        onClick={handleQuickAdd}
        disabled={soldOut || isAdding}
        aria-label={soldOut ? `${product.title} is sold out` : `Quick add ${product.title} to bag`}
        className={cn(
          quickAddClass,
          'mt-2 flex w-full border-muted-foreground uppercase text-foreground hover:border-foreground lg:hidden',
        )}
      >
        {soldOut ? 'Sold out' : isAdding ? 'Adding…' : 'Quick add'}
      </button>
    </article>
  )
}
