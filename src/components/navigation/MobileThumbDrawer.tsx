'use client'

import { ArrowUpRight, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import useSWR from 'swr'
import { getCollectionAction } from '@/app/actions/navigation'
import { buttonClasses } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@/components/ui/drawer'
import { formatMoney } from '@/lib/format'
import type { MobileMenuItem } from '@/lib/sanity/types'

type CollectionKey = readonly ['menu-collection', string]

/**
 * Mobile menu as a bottom sheet with two levels:
 * root categories (40px thumbnails) → category level (products + view all).
 * Back / Close / main CTA stay anchored in the sheet footer.
 */
export function MobileThumbDrawer({
  open,
  onOpenChange,
  items,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: MobileMenuItem[]
}) {
  const [activeItem, setActiveItem] = useState<MobileMenuItem | null>(null)

  const { data: collection, isLoading } = useSWR(
    open && activeItem?.collectionHandle
      ? (['menu-collection', activeItem.collectionHandle] as const)
      : null,
    ([, handle]: CollectionKey) => getCollectionAction(handle),
    { revalidateOnFocus: false, shouldRetryOnError: false },
  )

  const handleOpenChange = (next: boolean) => {
    if (!next) setActiveItem(null)
    onOpenChange(next)
  }

  const close = () => handleOpenChange(false)

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerContent layout="bottom" className="lg:hidden">
        <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-4">
          <span aria-hidden="true" className="size-1.5 bg-foreground" />
          <DrawerTitle className="eyebrow">
            {activeItem ? activeItem.label : 'Menu'}
          </DrawerTitle>
        </div>
        <DrawerDescription className="sr-only">
          Browse Marvelle categories and products with one hand.
        </DrawerDescription>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {activeItem ? (
            <div className="flex flex-col gap-4 px-4 py-4">
              {collection?.description && (
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {collection.description}
                </p>
              )}

              <ul className="flex flex-col border-t border-border">
                {isLoading &&
                  [0, 1, 2, 3].map((row) => (
                    <li
                      key={row}
                      aria-hidden="true"
                      className="flex items-center gap-4 border-b border-border py-3"
                    >
                      <span className="size-10 shrink-0 animate-pulse bg-surface" />
                      <span className="h-3 w-2/3 animate-pulse bg-surface" />
                    </li>
                  ))}

                {!isLoading &&
                  collection?.products.map((product) => (
                    <li key={product.id} className="border-b border-border">
                      <Link
                        href={`/product/${product.handle}`}
                        onClick={close}
                        className="flex min-h-[64px] items-center gap-4 py-2"
                      >
                        <span className="relative block size-10 shrink-0 overflow-hidden bg-surface">
                          {product.featuredImage && (
                            <Image
                              src={product.featuredImage.url}
                              alt=""
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          )}
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="eyebrow truncate">{product.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {product.productType}
                          </span>
                        </span>
                        <span className="shrink-0 text-xs tabular-nums">
                          {formatMoney(product.priceRange.minVariantPrice)}
                        </span>
                      </Link>
                    </li>
                  ))}

                {!isLoading && (!collection || collection.products.length === 0) && (
                  <li className="py-8 text-sm text-muted-foreground">
                    Products in this category will appear here shortly.
                  </li>
                )}
              </ul>
            </div>
          ) : (
            <>
              <ul className="flex flex-col px-4 py-2">
                {items.map((item) => {
                  const row = (
                    <>
                      <span className="relative block size-10 shrink-0 overflow-hidden bg-surface">
                        {item.imageUrl && (
                          <Image
                            src={item.imageUrl}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        )}
                      </span>
                      <span className="eyebrow flex-1 text-left">{item.label}</span>
                      {item.collectionHandle ? (
                        <ChevronRight
                          aria-hidden="true"
                          className="size-4 text-muted-foreground"
                          strokeWidth={1.25}
                        />
                      ) : (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 text-muted-foreground"
                          strokeWidth={1.25}
                        />
                      )}
                    </>
                  )

                  return (
                    <li key={item.label} className="border-b border-border last:border-b-0">
                      {item.collectionHandle ? (
                        <button
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className="flex min-h-[62px] w-full items-center gap-4 py-2 text-foreground"
                        >
                          {row}
                        </button>
                      ) : (
                        <Link
                          href={item.href ?? '/collection/all'}
                          onClick={close}
                          className="flex min-h-[62px] w-full items-center gap-4 py-2 text-foreground"
                        >
                          {row}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>

              <div className="flex flex-col gap-1 border-t border-border px-4 py-3">
                <Link
                  href="/account"
                  onClick={close}
                  className="eyebrow flex h-11 items-center text-muted-foreground transition-colors duration-150 ease-editorial hover:text-foreground"
                >
                  Client Account
                </Link>
                <Link
                  href="/client-care"
                  onClick={close}
                  className="eyebrow flex h-11 items-center text-muted-foreground transition-colors duration-150 ease-editorial hover:text-foreground"
                >
                  Client Care
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Anchored footer controls */}
        {activeItem ? (
          <div className="grid shrink-0 grid-cols-3 gap-2 border-t border-border px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              className={buttonClasses({ variant: 'subtle', className: 'w-full' })}
            >
              Back
            </button>
            <DrawerClose className={buttonClasses({ variant: 'subtle', className: 'w-full' })}>
              Close
            </DrawerClose>
            <Link
              href={
                activeItem.collectionHandle
                  ? `/collection/${activeItem.collectionHandle}`
                  : (activeItem.href ?? '/collection/all')
              }
              onClick={close}
              className={buttonClasses({ className: 'w-full' })}
            >
              View all
            </Link>
          </div>
        ) : (
          <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-border px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
            <DrawerClose className={buttonClasses({ variant: 'subtle', className: 'w-full' })}>
              Close
            </DrawerClose>
            <Link
              href="/collection/all"
              onClick={close}
              className={buttonClasses({ className: 'w-full' })}
            >
              Shop All
            </Link>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  )
}
