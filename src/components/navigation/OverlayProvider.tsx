'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { MobileMenuItem } from '@/lib/sanity/types'
import { MobileThumbDrawer } from './MobileThumbDrawer'
import { SearchDrawer } from './SearchDrawer'

type OverlayContextValue = {
  openSearch: () => void
  openMenu: () => void
}

const OverlayContext = createContext<OverlayContextValue | null>(null)

export function useOverlays(): OverlayContextValue {
  const context = useContext(OverlayContext)
  if (!context) {
    throw new Error('useOverlays must be used inside OverlayProvider')
  }
  return context
}

export function OverlayProvider({
  mobileMenu,
  children,
}: {
  mobileMenu: MobileMenuItem[]
  children: ReactNode
}) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const openSearch = useCallback(() => {
    setMenuOpen(false)
    setSearchOpen(true)
  }, [])

  const openMenu = useCallback(() => {
    setSearchOpen(false)
    setMenuOpen(true)
  }, [])

  const value = useMemo(() => ({ openSearch, openMenu }), [openSearch, openMenu])

  return (
    <OverlayContext.Provider value={value}>
      {children}
      <SearchDrawer open={searchOpen} onOpenChange={setSearchOpen} />
      <MobileThumbDrawer open={menuOpen} onOpenChange={setMenuOpen} items={mobileMenu} />
    </OverlayContext.Provider>
  )
}
