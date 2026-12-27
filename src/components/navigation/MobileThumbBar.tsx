'use client'

import Link from 'next/link'
import { useCart } from '@/components/cart/CartProvider'
import { useOverlays } from './OverlayProvider'

const cellClass =
  'flex h-full min-h-[56px] w-full items-center justify-center gap-1 px-1 text-[11px] font-medium uppercase tracking-[0.08em] text-foreground transition-colors duration-150 ease-editorial hover:text-muted-foreground'

/** Fixed bottom navigation for < 1024px: every primary action sits in the thumb zone. */
export function MobileThumbBar() {
  const { itemCount, openCart } = useCart()
  const { openSearch, openMenu } = useOverlays()

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <div className="grid h-14 grid-cols-4">
        <button type="button" onClick={openMenu} className={cellClass}>
          Menu
        </button>
        <button type="button" onClick={openSearch} className={cellClass}>
          Search
        </button>
        <Link href="/collection/all" className={cellClass}>
          Shop
        </Link>
        <button type="button" onClick={openCart} className={cellClass}>
          Bag
          {itemCount > 0 && (
            <span aria-hidden="true" className="tabular-nums">
              ({itemCount > 99 ? '99+' : itemCount})
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}
