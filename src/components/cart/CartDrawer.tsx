'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { buttonClasses } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerCloseButton,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@/components/ui/drawer'
import { formatMoney, moneyFromAmount, toAmount } from '@/lib/format'
import { cn } from '@/lib/utils'
import { CartLineItem } from './CartLineItem'
import { useCart } from './CartProvider'

const MAX_QUANTITY = 10
const FLAT_SHIPPING = 8

type DrawerMode = 'bag' | 'checkout' | 'confirmed'

export function CartDrawer() {
  const {
    cart,
    isCartLoading,
    itemCount,
    isOpen,
    closeCart,
    updateItem,
    removeItem,
    pendingLineIds,
    clearCart,
    freeShippingThreshold,
    error,
    clearError,
  } = useCart()

  const [mode, setMode] = useState<DrawerMode>('bag')
  const [orderId, setOrderId] = useState<string | null>(null)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setMode('bag')
      setOrderId(null)
      setIsPlacingOrder(false)
      clearError()
    }
  }, [isOpen, clearError])

  const currency = cart?.cost.subtotalAmount.currencyCode ?? 'EUR'
  const subtotal = cart ? toAmount(cart.cost.subtotalAmount) : 0
  const remaining = Math.max(0, freeShippingThreshold - subtotal)
  const progress =
    freeShippingThreshold > 0 ? Math.min(100, (subtotal / freeShippingThreshold) * 100) : 100
  const estimatedShipping =
    subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : FLAT_SHIPPING
  const estimatedTotal = subtotal + estimatedShipping
  const isDemoCheckout = Boolean(cart && cart.checkoutUrl === null)
  const lines = cart?.lines ?? []

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true)
    const success = await clearCart()
    setIsPlacingOrder(false)
    if (success) {
      setOrderId(`MV-${Math.floor(100000 + Math.random() * 900000)}`)
      setMode('confirmed')
    }
  }

  const title =
    mode === 'bag' ? `Bag (${itemCount})` : mode === 'checkout' ? 'Checkout' : 'Confirmation'

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeCart()
        else setMode('bag')
      }}
    >
      <DrawerContent layout="responsive">
        <div className="flex shrink-0 items-center justify-between border-b border-border py-3 pl-5 pr-3 lg:pl-6">
          <DrawerTitle className="eyebrow flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 bg-foreground" />
            {title}
          </DrawerTitle>
          <DrawerCloseButton />
        </div>
        <DrawerDescription className="sr-only">
          Review the items in your bag, update quantities and continue to checkout.
        </DrawerDescription>

        {error && (
          <div
            role="alert"
            className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-surface px-5 py-3 lg:px-6"
          >
            <p className="text-xs leading-relaxed text-foreground">{error}</p>
            <button
              type="button"
              onClick={clearError}
              className="h-11 shrink-0 px-2 text-[11px] font-medium uppercase tracking-[0.08em] underline underline-offset-4"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {mode === 'confirmed' ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-14 text-center">
              <span aria-hidden="true" className="size-1.5 bg-foreground" />
              <p className="eyebrow text-muted-foreground">Demo order {orderId}</p>
              <h2 className="text-balance text-2xl font-medium tracking-tight">
                Thank you. Your ritual is on its way.
              </h2>
              <p className="max-w-[36ch] text-pretty text-sm leading-relaxed text-muted-foreground">
                This is a preview confirmation — no payment was processed and no order was
                placed.
              </p>
            </div>
          ) : lines.length === 0 ? (
            isCartLoading ? (
              <div className="flex flex-col gap-6 px-5 py-6 lg:px-6" aria-hidden="true">
                {[0, 1].map((row) => (
                  <div key={row} className="flex gap-4">
                    <div className="h-[112px] w-[90px] animate-pulse bg-surface" />
                    <div className="flex flex-1 flex-col gap-3 py-1">
                      <div className="h-3 w-2/3 animate-pulse bg-surface" />
                      <div className="h-3 w-1/3 animate-pulse bg-surface" />
                      <div className="mt-auto h-11 w-32 animate-pulse bg-surface" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-5 px-6 py-16 text-center">
                <span aria-hidden="true" className="size-1.5 bg-foreground" />
                <p className="eyebrow text-muted-foreground">Your bag is empty</p>
                <p className="max-w-[30ch] text-pretty text-sm leading-relaxed text-muted-foreground">
                  Begin with a serum, a mask or a single velvet lip. Orders over{' '}
                  {formatMoney(moneyFromAmount(freeShippingThreshold, currency))} ship
                  complimentary.
                </p>
                <Link
                  href="/collection/all"
                  onClick={closeCart}
                  className={buttonClasses({ className: 'mt-1 w-full max-w-[280px]' })}
                >
                  Shop the collection
                </Link>
              </div>
            )
          ) : mode === 'bag' ? (
            <ul className="flex flex-col divide-y divide-border px-5 lg:px-6">
              {lines.map((line) => (
                <CartLineItem
                  key={line.id}
                  line={line}
                  isPending={pendingLineIds.includes(line.id)}
                  maxQuantity={MAX_QUANTITY}
                  onUpdateQuantity={updateItem}
                  onRemove={removeItem}
                  onNavigate={closeCart}
                />
              ))}
            </ul>
          ) : (
            <div className="flex flex-col gap-6 px-5 py-5 lg:px-6">
              <p className="border border-border bg-surface/60 p-4 text-xs leading-relaxed text-foreground">
                <span className="eyebrow block">Demo checkout</span>
                <span className="mt-2 block text-muted-foreground">
                  No payment is taken in preview mode. Connect your Shopify store and Checkout
                  redirects to Shopify&apos;s secure checkout with live shipping and taxes.
                </span>
              </p>

              <ul className="flex flex-col">
                {lines.map((line) => (
                  <li
                    key={line.id}
                    className="flex justify-between gap-4 border-b border-border py-4 first:border-t"
                  >
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="eyebrow truncate">
                        {line.merchandise.product.title}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {line.quantity} ×{' '}
                        {line.merchandise.selectedOptions
                          .map((option) => option.value)
                          .join(' · ')}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs tabular-nums">
                      {formatMoney(line.cost.totalAmount)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="flex flex-col gap-3 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="tabular-nums">{formatMoney(moneyFromAmount(subtotal, currency))}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Estimated shipping</dt>
                  <dd className="tabular-nums">
                    {estimatedShipping === 0
                      ? 'Complimentary'
                      : formatMoney(moneyFromAmount(estimatedShipping, currency))}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <dt className="eyebrow">Total</dt>
                  <dd className="text-sm tabular-nums">
                    {formatMoney(moneyFromAmount(estimatedTotal, currency))}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        {/* Anchored footer actions */}
        {mode === 'bag' && lines.length > 0 && (
          <div className="shrink-0 border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 lg:px-6">
            <div className="flex flex-col gap-2">
              <p className="text-xs text-muted-foreground">
                {remaining > 0 ? (
                  <>
                    Add{' '}
                    <span className="tabular-nums text-foreground">
                      {formatMoney(moneyFromAmount(remaining, currency))}
                    </span>{' '}
                    for complimentary shipping.
                  </>
                ) : (
                  'Complimentary shipping unlocked.'
                )}
              </p>
              <div
                role="progressbar"
                aria-label="Complimentary shipping progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                className="h-[2px] w-full bg-border"
              >
                <div
                  className="h-full bg-foreground transition-[width] duration-200 ease-editorial"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="eyebrow">Subtotal</span>
              <span className="text-sm tabular-nums">
                {formatMoney(cart?.cost.subtotalAmount ?? moneyFromAmount(0, currency))}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Shipping and taxes calculated at checkout.
            </p>

            {isDemoCheckout ? (
              <button
                type="button"
                onClick={() => setMode('checkout')}
                className={cn(buttonClasses({ className: 'mt-4 w-full' }))}
              >
                Checkout
              </button>
            ) : (
              <a
                href={cart?.checkoutUrl ?? '#'}
                onClick={(event) => {
                  if (window.self !== window.top && cart?.checkoutUrl) {
                    event.preventDefault()
                    window.open(cart.checkoutUrl, '_blank', 'noopener,noreferrer')
                  }
                }}
                className={buttonClasses({ className: 'mt-4 w-full' })}
              >
                Checkout
              </a>
            )}
          </div>
        )}

        {mode === 'checkout' && (
          <div className="grid shrink-0 grid-cols-[auto_1fr] gap-2 border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 lg:px-6">
            <button
              type="button"
              onClick={() => setMode('bag')}
              disabled={isPlacingOrder}
              className={buttonClasses({ variant: 'outline' })}
            >
              Back
            </button>
            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={isPlacingOrder || lines.length === 0}
              className={buttonClasses({ className: 'w-full' })}
            >
              {isPlacingOrder ? 'Placing order…' : 'Place order'}
            </button>
          </div>
        )}

        {mode === 'confirmed' && (
          <div className="shrink-0 border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 lg:px-6">
            <DrawerClose className={buttonClasses({ className: 'w-full' })}>
              Continue shopping
            </DrawerClose>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  )
}
