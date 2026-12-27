'use client'

import { Show, SignInButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useCart } from '@/components/cart/CartProvider'
import { Wordmark } from '@/components/ui/wordmark'
import type { NavItem } from '@/lib/sanity/types'
import { cn } from '@/lib/utils'
import { MegaMenu } from './MegaMenu'
import { useOverlays } from './OverlayProvider'

const navItemClass =
  'eyebrow relative flex h-11 items-center text-foreground transition-colors duration-150 ease-editorial hover:text-muted-foreground'

export function DesktopHeader({ nav }: { nav: NavItem[] }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const closeTimer = useRef<number | null>(null)
  const pathname = usePathname()
  const { itemCount, openCart } = useCart()
  const { openSearch } = useOverlays()

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140)
  }, [cancelClose])

  const openMega = useCallback(
    (label: string) => {
      cancelClose()
      setOpenMenu(label)
    },
    [cancelClose],
  )

  useEffect(() => {
    setOpenMenu(null)
  }, [pathname])

  useEffect(() => cancelClose, [cancelClose])

  const activeMega = nav.find((item) => item.label === openMenu && item.columns.length > 0) ?? null

  const handleOpenSearch = () => {
    setOpenMenu(null)
    openSearch()
  }

  const handleOpenBag = () => {
    setOpenMenu(null)
    openCart()
  }

  return (
    <header
      className="sticky top-0 z-40 hidden border-b border-border bg-background lg:block"
      onMouseLeave={scheduleClose}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpenMenu(null)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          cancelClose()
          setOpenMenu(null)
        }
      }}
    >
      <div className="mx-auto grid min-h-[72px] w-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-6 xl:px-10">
        <nav aria-label="Primary" className="flex items-center gap-7 xl:gap-9">
          {nav.map((item) =>
            item.columns.length > 0 ? (
              <button
                key={item.label}
                type="button"
                aria-expanded={openMenu === item.label}
                aria-controls="mega-menu"
                onMouseEnter={() => openMega(item.label)}
                onFocus={() => openMega(item.label)}
                onClick={() => openMega(item.label)}
                className={cn(
                  navItemClass,
                  'after:absolute after:bottom-[13px] after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-200 after:ease-editorial hover:after:scale-x-100 aria-expanded:after:scale-x-100',
                )}
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => {
                  cancelClose()
                  setOpenMenu(null)
                }}
                className={navItemClass}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <Link
          href="/"
          aria-label="Marvelle — home"
          className="inline-flex h-11 items-center justify-center px-4"
        >
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end gap-6 xl:gap-8">
          <button type="button" onClick={handleOpenSearch} className={navItemClass}>
            Search
          </button>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                onClick={() => {
                  cancelClose()
                  setOpenMenu(null)
                }}
                className={navItemClass}
              >
                Sign in
              </button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <Link
              href="/account"
              onMouseEnter={() => {
                cancelClose()
                setOpenMenu(null)
              }}
              className={navItemClass}
            >
              Account
            </Link>
            <UserButton />
          </Show>
          <button
            type="button"
            onClick={handleOpenBag}
            aria-label={`Open bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            className={navItemClass}
          >
            Bag ({itemCount})
          </button>
        </div>
      </div>

      {activeMega && (
        <MegaMenu
          item={activeMega}
          onNavigate={() => setOpenMenu(null)}
          onMouseEnter={cancelClose}
        />
      )}
    </header>
  )
}
