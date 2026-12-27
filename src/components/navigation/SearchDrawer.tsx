'use client'

import { ArrowUpRight, Search } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { searchProductsAction } from '@/app/actions/search'
import { buttonClasses } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerCloseButton,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@/components/ui/drawer'
import { formatMoney } from '@/lib/format'

const POPULAR_SEARCHES = ['Serum', 'Lipstick', 'Hair mask', 'Night cream']

const QUICK_LINKS = [
  { label: 'Skincare', href: '/collection/skincare' },
  { label: 'Hair', href: '/collection/hair' },
  { label: 'Makeup', href: '/collection/makeup' },
  { label: 'Lips', href: '/collection/lips' },
  { label: 'New Arrivals', href: '/collection/new' },
]

const DEBOUNCE_MS = 150

type SearchKey = readonly ['search', string]

export function SearchDrawer({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setDebouncedQuery('')
      return
    }
    const timer = window.setTimeout(() => setDebouncedQuery(trimmed), DEBOUNCE_MS)
    return () => window.clearTimeout(timer)
  }, [query])

  const {
    data: results,
    isLoading,
    isValidating,
  } = useSWR(
    open && debouncedQuery ? (['search', debouncedQuery] as const) : null,
    ([, term]: SearchKey) => searchProductsAction(term),
    {
      keepPreviousData: true,
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    },
  )

  const trimmedQuery = query.trim()
  const hasQuery = trimmedQuery.length > 0
  const isSearching =
    hasQuery && (isLoading || isValidating || debouncedQuery !== trimmedQuery)

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setQuery('')
      setDebouncedQuery('')
    }
    onOpenChange(next)
  }

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerContent layout="modal">
        <div className="flex shrink-0 items-center gap-3 border-b border-foreground pl-5 pr-3 lg:pl-7">
          <Search
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
            strokeWidth={1.25}
          />
          <form
            role="search"
            className="flex min-w-0 flex-1 items-center"
            onSubmit={(event) => event.preventDefault()}
          >
            <DrawerTitle className="sr-only">Search</DrawerTitle>
            <input
              type="search"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              autoComplete="off"
              className="h-14 w-full min-w-0 bg-transparent text-base text-foreground outline-none [&::-webkit-search-cancel-button]:hidden lg:h-16"
            />
          </form>
          <DrawerCloseButton className="hidden lg:inline-flex" />
        </div>
        <DrawerDescription className="sr-only">
          Search the Marvelle catalogue with instant product suggestions.
        </DrawerDescription>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 lg:px-7">
          {!hasQuery ? (
            <div className="flex flex-col gap-8 py-6">
              <section className="flex flex-col gap-3" aria-label="Popular searches">
                <p className="eyebrow flex items-center gap-2 text-muted-foreground">
                  <span aria-hidden="true" className="size-1.5 bg-foreground" />
                  Popular searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="eyebrow h-11 border border-border px-4 text-foreground transition-colors duration-150 ease-editorial hover:border-foreground"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </section>

              <section className="flex flex-col gap-3" aria-label="Browse categories">
                <p className="eyebrow flex items-center gap-2 text-muted-foreground">
                  <span aria-hidden="true" className="size-1.5 bg-foreground" />
                  Browse
                </p>
                <ul className="flex flex-col border-t border-border">
                  {QUICK_LINKS.map((link) => (
                    <li key={link.href} className="border-b border-border">
                      <Link
                        href={link.href}
                        onClick={() => handleOpenChange(false)}
                        className="flex h-12 items-center justify-between text-sm text-foreground transition-colors duration-150 ease-editorial hover:text-muted-foreground"
                      >
                        {link.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4"
                          strokeWidth={1.25}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <div className="flex flex-col pb-4 pt-4">
              <p className="eyebrow pb-3 text-muted-foreground" aria-live="polite">
                {isSearching
                  ? 'Searching…'
                  : results
                    ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
                    : ''}
              </p>

              {results && results.length > 0 ? (
                <ul className="flex flex-col border-t border-border">
                  {results.map((product) => (
                    <li key={product.id} className="border-b border-border">
                      <Link
                        href={`/product/${product.handle}`}
                        onClick={() => handleOpenChange(false)}
                        className="flex min-h-[76px] items-center gap-4 py-3 text-foreground transition-colors duration-150 ease-editorial hover:text-muted-foreground"
                      >
                        <span className="relative block h-[60px] w-12 shrink-0 overflow-hidden bg-surface">
                          {product.featuredImage && (
                            <Image
                              src={product.featuredImage.url}
                              alt=""
                              fill
                              sizes="48px"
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
                </ul>
              ) : isSearching ? (
                <div className="flex flex-col gap-4 border-t border-border pt-5" aria-hidden="true">
                  {[0, 1, 2].map((row) => (
                    <div key={row} className="flex items-center gap-4">
                      <div className="h-[60px] w-12 animate-pulse bg-surface" />
                      <div className="flex flex-1 flex-col gap-2">
                        <div className="h-3 w-1/2 animate-pulse bg-surface" />
                        <div className="h-3 w-1/4 animate-pulse bg-surface" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-5 border-t border-border pt-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    No results for &ldquo;{trimmedQuery}&rdquo;. Try one of these instead:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="eyebrow h-11 border border-border px-4 text-foreground transition-colors duration-150 ease-editorial hover:border-foreground"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile footer: controls anchored in the thumb zone */}
        <div className="shrink-0 border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
          <DrawerClose className={buttonClasses({ variant: 'outline', className: 'w-full' })}>
            Close
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
