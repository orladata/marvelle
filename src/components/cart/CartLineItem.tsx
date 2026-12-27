'use client'

import { Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatMoney } from '@/lib/format'
import type { CartLine } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'

const stepButtonClass =
  'flex size-11 items-center justify-center border border-border text-foreground transition-colors duration-150 ease-editorial hover:border-foreground disabled:cursor-not-allowed disabled:opacity-40'

type CartLineItemProps = {
  line: CartLine
  isPending: boolean
  maxQuantity: number
  onUpdateQuantity: (lineId: string, quantity: number) => void
  onRemove: (lineId: string) => void
  onNavigate: () => void
}

export function CartLineItem({
  line,
  isPending,
  maxQuantity,
  onUpdateQuantity,
  onRemove,
  onNavigate,
}: CartLineItemProps) {
  const { merchandise } = line
  const image = merchandise.image ?? merchandise.product.featuredImage
  const productTitle = merchandise.product.title
  const options = merchandise.selectedOptions.map((option) => option.value).join(' · ')
  const productHref = `/product/${merchandise.product.handle}`

  return (
    <li className={cn('flex gap-4 py-5', isPending && 'opacity-60')}>
      <Link
        href={productHref}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block h-[112px] w-[90px] shrink-0 overflow-hidden bg-surface"
      >
        {image && (
          <Image
            src={image.url}
            alt=""
            fill
            sizes="90px"
            className="object-cover"
          />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col">
            <Link
              href={productHref}
              onClick={onNavigate}
              className="eyebrow flex min-h-11 items-center truncate transition-colors duration-150 ease-editorial hover:text-muted-foreground"
            >
              {productTitle}
            </Link>
            {options && <p className="text-xs text-muted-foreground">{options}</p>}
          </div>
          <span className="shrink-0 text-xs tabular-nums">
            {formatMoney(line.cost.totalAmount)}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <div
            role="group"
            aria-label={`Quantity for ${productTitle}`}
            className="flex items-center"
          >
            <button
              type="button"
              onClick={() => onUpdateQuantity(line.id, line.quantity - 1)}
              disabled={isPending || line.quantity <= 1}
              aria-label="Decrease quantity"
              className={stepButtonClass}
            >
              <Minus aria-hidden="true" className="size-3.5" strokeWidth={1.25} />
            </button>
            <span
              aria-live="polite"
              className="flex h-11 w-10 items-center justify-center border-y border-border text-xs tabular-nums"
            >
              {line.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(line.id, line.quantity + 1)}
              disabled={isPending || line.quantity >= maxQuantity}
              aria-label="Increase quantity"
              className={stepButtonClass}
            >
              <Plus aria-hidden="true" className="size-3.5" strokeWidth={1.25} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemove(line.id)}
            disabled={isPending}
            className="h-11 px-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}
