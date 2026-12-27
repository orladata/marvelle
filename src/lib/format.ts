import type { Money } from './shopify/types'

const formatters = new Map<string, Intl.NumberFormat>()

function formatterFor(currencyCode: string, fractionDigits: number): Intl.NumberFormat {
  const key = `${currencyCode}:${fractionDigits}`
  const cached = formatters.get(key)
  if (cached) return cached

  const formatter = new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: currencyCode,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: 2,
  })
  formatters.set(key, formatter)
  return formatter
}

/** Formats Storefront `Money` values as e.g. `€68`, `€45.50` or `€120`. */
export function formatMoney(money: Money): string {
  const amount = Number(money.amount)
  if (!Number.isFinite(amount)) return ''
  return formatterFor(money.currencyCode, Number.isInteger(amount) ? 0 : 2).format(amount)
}

export function toAmount(money: Money): number {
  const amount = Number(money.amount)
  return Number.isFinite(amount) ? amount : 0
}

export function moneyFromAmount(amount: number, currencyCode: string): Money {
  return { amount: amount.toFixed(2), currencyCode }
}
