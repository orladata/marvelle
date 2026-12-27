'use client'

import { X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ProductGrid } from '@/components/product/ProductGrid'
import { buttonClasses } from '@/components/ui/button'
import type { Product } from '@/lib/shopify/types'
import { CollectionFilterDrawer } from './CollectionFilterDrawer'
import {
  buildFilterOptions,
  countActiveFilters,
  EMPTY_FILTERS,
  filterAndSortProducts,
  filterProducts,
  getSortLabel,
  toggleValue,
  type FilterGroupKey,
  type FilterState,
  type SortValue,
} from './collectionFilters'

export function CollectionBrowser({ products }: { products: Product[] }) {
  const options = useMemo(() => buildFilterOptions(products), [products])

  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS)
  const [sort, setSort] = useState<SortValue>('featured')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [draftFilters, setDraftFilters] = useState<FilterState>(EMPTY_FILTERS)
  const [draftSort, setDraftSort] = useState<SortValue>('featured')

  const visibleProducts = useMemo(
    () => filterAndSortProducts(products, filters, sort),
    [products, filters, sort],
  )
  const activeCount = countActiveFilters(filters) + (sort !== 'featured' ? 1 : 0)

  const draftResultCount = useMemo(
    () => filterProducts(products, draftFilters).length,
    [products, draftFilters],
  )
  const draftActiveCount = countActiveFilters(draftFilters) + (draftSort !== 'featured' ? 1 : 0)

  const openDrawer = () => {
    setDraftFilters(filters)
    setDraftSort(sort)
    setDrawerOpen(true)
  }

  const applyDraft = () => {
    setFilters(draftFilters)
    setSort(draftSort)
    setDrawerOpen(false)
  }

  const clearAll = () => {
    setFilters(EMPTY_FILTERS)
    setSort('featured')
  }

  const toggleFilter = (group: FilterGroupKey, value: string) => {
    setFilters((current) => ({ ...current, [group]: toggleValue(current[group], value) }))
  }

  const toggleDraftFilter = (group: FilterGroupKey, value: string) => {
    setDraftFilters((current) => ({
      ...current,
      [group]: toggleValue(current[group], value),
    }))
  }

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [
    ...(sort !== 'featured'
      ? [
          {
            key: 'sort',
            label: `Sort: ${getSortLabel(sort)}`,
            onRemove: () => setSort('featured'),
          },
        ]
      : []),
    ...filters.categories.map((value) => ({
      key: `category-${value}`,
      label: value,
      onRemove: () => toggleFilter('categories', value),
    })),
    ...filters.colors.map((value) => ({
      key: `color-${value}`,
      label: value,
      onRemove: () => toggleFilter('colors', value),
    })),
    ...filters.sizes.map((value) => ({
      key: `size-${value}`,
      label: value,
      onRemove: () => toggleFilter('sizes', value),
    })),
  ]

  return (
    <div className="flex flex-col gap-5 pt-5 lg:pt-6">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <p
          aria-live="polite"
          className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground tabular-nums"
        >
          {activeCount > 0
            ? `Showing ${visibleProducts.length} of ${products.length}`
            : ''}
        </p>
        <button
          type="button"
          onClick={openDrawer}
          aria-haspopup="dialog"
          className={buttonClasses({ variant: 'outline', size: 'sm' })}
        >
          Filter &amp; Sort
          {activeCount > 0 && <span className="tabular-nums">({activeCount})</span>}
        </button>
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              aria-label={`Remove filter ${chip.label}`}
              className="eyebrow flex h-11 items-center gap-2 border border-muted-foreground px-3 text-foreground transition-colors duration-150 ease-editorial hover:border-foreground"
            >
              {chip.label}
              <X aria-hidden="true" className="size-3" strokeWidth={1.5} />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="eyebrow h-11 px-2 text-muted-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-foreground"
          >
            Clear all
          </button>
        </div>
      )}

      {visibleProducts.length > 0 ? (
        <ProductGrid products={visibleProducts} priorityCount={4} />
      ) : (
        <div className="flex flex-col items-center gap-4 border border-border px-6 py-16 text-center">
          <p className="eyebrow flex items-center gap-2 text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 bg-foreground" />
            No matches
          </p>
          <p className="max-w-[38ch] text-pretty text-sm leading-relaxed text-muted-foreground">
            No products match this combination of filters. Try removing a filter or clear them
            all.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className={buttonClasses({ variant: 'outline', size: 'sm' })}
          >
            Clear all filters
          </button>
        </div>
      )}

      <CollectionFilterDrawer
        open={drawerOpen}
        onOpenChange={(open) => {
          if (open) openDrawer()
          else setDrawerOpen(false)
        }}
        options={options}
        filters={draftFilters}
        sort={draftSort}
        onToggle={toggleDraftFilter}
        onSortChange={setDraftSort}
        onClear={() => {
          setDraftFilters(EMPTY_FILTERS)
          setDraftSort('featured')
        }}
        onApply={applyDraft}
        resultCount={draftResultCount}
        activeCount={draftActiveCount}
      />
    </div>
  )
}
