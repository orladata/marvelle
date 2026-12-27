'use client'

import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useCart } from '@/components/cart/CartProvider'
import { buttonClasses } from '@/components/ui/button'
import { formatMoney, moneyFromAmount } from '@/lib/format'
import type { Product, ProductVariant } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'

const SHIPPING_COPY =
  'Complimentary shipping on all orders over {threshold}. Orders leave our Porto studio within 1–2 business days and arrive in 2–4 business days across Portugal and the EU. Every order includes two complimentary samples.'

const RETURNS_COPY =
  'If a formula is not right for you, request a return within 30 days of delivery provided the product is at least 50% full. Email care@marvelle.com and our client care team will arrange a prepaid return label.'

function selectionFromVariant(variant: ProductVariant | undefined): Record<string, string> {
  const selection: Record<string, string> = {}
  variant?.selectedOptions.forEach((option) => {
    selection[option.name] = option.value
  })
  return selection
}

export function ProductPurchasePanel({
  product,
  freeShippingThreshold,
}: {
  product: Product
  freeShippingThreshold: number
}) {
  const { addItem, addingVariantId } = useCart()

  const initialVariant = product.variants.find((variant) => variant.availableForSale) ?? product.variants[0]
  const [selection, setSelection] = useState<Record<string, string>>(() =>
    selectionFromVariant(initialVariant),
  )

  const visibleOptions = useMemo(
    () => product.options.filter((option) => option.values.length > 1),
    [product.options],
  )
  const quickOption = visibleOptions[0] ?? null

  const selectedVariant = useMemo(
    () =>
      product.variants.find((variant) =>
        variant.selectedOptions.every((option) => selection[option.name] === option.value),
      ) ?? initialVariant,
    [product.variants, selection, initialVariant],
  )

  const paragraphs = useMemo(
    () =>
      product.description
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean),
    [product.description],
  )
  const lead = paragraphs[0] ?? ''

  const price = selectedVariant?.price ?? product.priceRange.minVariantPrice
  const compareAtPrice = selectedVariant?.compareAtPrice ?? null
  const hasDiscount =
    compareAtPrice !== null && Number(compareAtPrice.amount) > Number(price.amount)
  const currency = price.currencyCode
  const thresholdMoney = moneyFromAmount(freeShippingThreshold, currency)

  const isOptionValueAvailable = (optionName: string, value: string) =>
    product.variants.some(
      (variant) =>
        variant.availableForSale &&
        variant.selectedOptions.every((option) =>
          option.name === optionName
            ? option.value === value
            : selection[option.name] === option.value,
        ),
    )

  const selectOption = (optionName: string, value: string) => {
    setSelection((current) => {
      const next = { ...current, [optionName]: value }
      const match = product.variants.find((variant) =>
        variant.selectedOptions.every((option) => next[option.name] === option.value),
      )
      if (match) return next

      const fallback = product.variants.find(
        (variant) =>
          variant.availableForSale &&
          variant.selectedOptions.some(
            (option) => option.name === optionName && option.value === value,
          ),
      )
      return fallback ? selectionFromVariant(fallback) : next
    })
  }

  const isAdding = Boolean(selectedVariant && addingVariantId === selectedVariant.id)
  const soldOut = !selectedVariant?.availableForSale
  const canAdd = Boolean(selectedVariant?.availableForSale) && !isAdding

  const handleAdd = () => {
    if (selectedVariant?.availableForSale) void addItem(selectedVariant.id)
  }

  const renderOptionValue = (optionName: string, value: string) => {
    const selected = selection[optionName] === value
    const available = isOptionValueAvailable(optionName, value)

    return (
      <button
        key={value}
        type="button"
        onClick={() => selectOption(optionName, value)}
        disabled={!available}
        aria-pressed={selected}
        className={cn(
          'h-11 min-w-11 shrink-0 whitespace-nowrap border px-4 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-150 ease-editorial',
          selected
            ? 'border-foreground bg-foreground text-background'
            : 'border-muted-foreground text-foreground hover:border-foreground',
          !available && 'cursor-not-allowed border-border text-muted-foreground line-through hover:border-border',
        )}
      >
        {value}
      </button>
    )
  }

  const addLabel = isAdding ? 'Adding…' : soldOut ? 'Sold out' : 'Add to bag'

  return (
    <>
      <div className="flex flex-col gap-6 lg:gap-7">
        <div className="flex flex-col gap-4">
          <p className="eyebrow flex items-center gap-2 text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 bg-foreground" />
            {product.productType}
          </p>
          <h1 className="text-balance text-3xl font-medium tracking-tight lg:text-4xl">
            {product.title}
          </h1>
          <div className="flex items-baseline gap-3">
            <p className="text-lg tabular-nums">{formatMoney(price)}</p>
            {hasDiscount && compareAtPrice && (
              <p className="text-sm text-muted-foreground line-through tabular-nums">
                {formatMoney(compareAtPrice)}
              </p>
            )}
          </div>
          {lead && (
            <p className="max-w-[52ch] text-pretty text-sm leading-relaxed text-muted-foreground lg:text-[15px]">
              {lead}
            </p>
          )}
        </div>

        {visibleOptions.length > 0 && (
          <div className="flex flex-col gap-5">
            {visibleOptions.map((option, index) => (
              <div
                key={option.id}
                role="group"
                aria-labelledby={`product-option-${index}`}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <p id={`product-option-${index}`} className="eyebrow">
                    {option.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selection[option.name]}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {option.values.map((value) => renderOptionValue(option.name, value))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!canAdd}
            className={buttonClasses({ className: 'hidden w-full lg:inline-flex' })}
          >
            {addLabel}
          </button>
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 shrink-0 bg-foreground" />
            Complimentary shipping over {formatMoney(thresholdMoney)}
          </p>
        </div>

        <div className="flex flex-col border-t border-border">
          <details className="group border-b border-border">
            <summary className="eyebrow flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              Details
              <Plus
                aria-hidden="true"
                className="size-4 transition-transform duration-200 ease-editorial group-open:rotate-45"
                strokeWidth={1.25}
              />
            </summary>
            <div className="flex flex-col gap-3 pb-5 text-sm leading-relaxed text-muted-foreground">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
          </details>

          <details className="group border-b border-border">
            <summary className="eyebrow flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              Shipping
              <Plus
                aria-hidden="true"
                className="size-4 transition-transform duration-200 ease-editorial group-open:rotate-45"
                strokeWidth={1.25}
              />
            </summary>
            <p className="pb-5 text-pretty text-sm leading-relaxed text-muted-foreground">
              {SHIPPING_COPY.replace('{threshold}', formatMoney(thresholdMoney))}
            </p>
          </details>

          <details className="group border-b border-border">
            <summary className="eyebrow flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              Returns
              <Plus
                aria-hidden="true"
                className="size-4 transition-transform duration-200 ease-editorial group-open:rotate-45"
                strokeWidth={1.25}
              />
            </summary>
            <p className="pb-5 text-pretty text-sm leading-relaxed text-muted-foreground">
              {RETURNS_COPY}
            </p>
          </details>
        </div>
      </div>

      {/* Mobile sticky purchase bar — sits directly above the thumb bar / safe area */}
      <div className="fixed inset-x-0 bottom-[calc(56px+env(safe-area-inset-bottom))] z-30 border-t border-border bg-background/95 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3 px-4 py-2.5">
          {quickOption && (
            <div
              role="group"
              aria-label={`Quick select ${quickOption.name}`}
              className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto py-0.5"
            >
              {quickOption.values.map((value) => renderOptionValue(quickOption.name, value))}
            </div>
          )}
          <button
            type="button"
            onClick={handleAdd}
            disabled={!canAdd}
            className={buttonClasses({
              className: cn('h-12 shrink-0', quickOption ? 'min-w-[148px]' : 'w-full'),
            })}
          >
            {soldOut ? 'Sold out' : isAdding ? 'Adding…' : `Add — ${formatMoney(price)}`}
          </button>
        </div>
      </div>
    </>
  )
}
