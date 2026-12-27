'use client'

import { buttonClasses } from '@/components/ui/button'
import {
  Drawer,
  DrawerCloseButton,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@/components/ui/drawer'
import { CollectionFilterPanel } from './CollectionFilterPanel'
import type {
  FilterGroupKey,
  FilterOptions,
  FilterState,
  SortValue,
} from './collectionFilters'

type CollectionFilterDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  options: FilterOptions
  filters: FilterState
  sort: SortValue
  onToggle: (group: FilterGroupKey, value: string) => void
  onSortChange: (sort: SortValue) => void
  onClear: () => void
  onApply: () => void
  resultCount: number
  activeCount: number
}

/** Bottom sheet on mobile, right-hand drawer on desktop. Footer actions stay anchored. */
export function CollectionFilterDrawer({
  open,
  onOpenChange,
  options,
  filters,
  sort,
  onToggle,
  onSortChange,
  onClear,
  onApply,
  resultCount,
  activeCount,
}: CollectionFilterDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent layout="responsive">
        <div className="flex shrink-0 items-center justify-between border-b border-border py-3 pl-5 pr-3 lg:pl-6">
          <DrawerTitle className="eyebrow flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 bg-foreground" />
            Filter &amp; Sort
          </DrawerTitle>
          <DrawerCloseButton />
        </div>
        <DrawerDescription className="sr-only">
          Filter products by category, color and size, or change the sort order.
        </DrawerDescription>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 lg:px-6">
          <CollectionFilterPanel
            options={options}
            filters={filters}
            sort={sort}
            onToggle={onToggle}
            onSortChange={onSortChange}
          />
        </div>

        <div className="grid shrink-0 grid-cols-[auto_1fr] gap-2 border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 lg:px-6">
          <button
            type="button"
            onClick={onClear}
            disabled={activeCount === 0}
            className={buttonClasses({ variant: 'outline' })}
          >
            Clear all
          </button>
          <button type="button" onClick={onApply} className={buttonClasses({ className: 'w-full' })}>
            Show {resultCount} {resultCount === 1 ? 'product' : 'products'}
          </button>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
