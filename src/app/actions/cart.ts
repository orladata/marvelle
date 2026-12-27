'use server'

import { randomUUID } from 'node:crypto'
import { cookies } from 'next/headers'
import { moneyFromAmount } from '@/lib/format'
import { isShopifyConfigured } from '@/lib/shopify/client'
import { findMockVariant } from '@/lib/shopify/mock'
import {
  cartCreate,
  cartLinesAdd,
  cartLinesRemove,
  cartLinesUpdate,
  getCart,
} from '@/lib/shopify/mutations'
import type { Cart, CartLine } from '@/lib/shopify/types'

export type CartResult = {
  cart: Cart | null
  error: string | null
}

const CART_COOKIE = 'marvelle_cart_id'
const MOCK_CART_COOKIE = 'marvelle_mock_cart'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30
const MAX_QUANTITY = 10

const GENERIC_ERROR = 'Something went wrong while updating your bag. Please try again.'

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: COOKIE_MAX_AGE,
} as const

/* -------------------------------------------------------------------------- */
/* Mock cart stored in an HTTP-only cookie                                    */
/* -------------------------------------------------------------------------- */

type StoredMockLine = {
  id: string
  variantId: string
  quantity: number
}

type StoredMockCart = {
  id: string
  lines: StoredMockLine[]
}

function encodeMockCart(cart: StoredMockCart): string {
  return Buffer.from(JSON.stringify(cart), 'utf8').toString('base64url')
}

function decodeMockCart(raw: string | undefined): StoredMockCart | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(Buffer.from(raw, 'base64url').toString('utf8')) as StoredMockCart
    if (!parsed?.id || !Array.isArray(parsed.lines)) return null
    return {
      id: String(parsed.id),
      lines: parsed.lines.filter(
        (line) =>
          typeof line?.id === 'string' &&
          typeof line?.variantId === 'string' &&
          Number.isInteger(line?.quantity) &&
          line.quantity > 0,
      ),
    }
  } catch {
    return null
  }
}

async function readMockCartCookie(): Promise<StoredMockCart | null> {
  const cookieStore = await cookies()
  return decodeMockCart(cookieStore.get(MOCK_CART_COOKIE)?.value)
}

async function writeMockCartCookie(cart: StoredMockCart | null): Promise<void> {
  const cookieStore = await cookies()
  if (!cart || cart.lines.length === 0) {
    cookieStore.delete(MOCK_CART_COOKIE)
    return
  }
  cookieStore.set(MOCK_CART_COOKIE, encodeMockCart(cart), COOKIE_OPTIONS)
}

/** Rehydrates the stored lines against the mock catalog (prices always fresh). */
function resolveMockCart(stored: StoredMockCart | null): Cart | null {
  if (!stored) return null

  const lines: CartLine[] = []
  let totalQuantity = 0
  let subtotal = 0
  let currencyCode = 'EUR'

  for (const storedLine of stored.lines) {
    const found = findMockVariant(storedLine.variantId)
    if (!found) continue

    const { product, variant } = found
    const lineTotal = Number(variant.price.amount) * storedLine.quantity
    currencyCode = variant.price.currencyCode

    lines.push({
      id: storedLine.id,
      quantity: storedLine.quantity,
      cost: {
        totalAmount: moneyFromAmount(lineTotal, variant.price.currencyCode),
      },
      merchandise: {
        ...variant,
        product: {
          id: product.id,
          handle: product.handle,
          title: product.title,
          featuredImage: product.featuredImage,
        },
      },
    })

    totalQuantity += storedLine.quantity
    subtotal += lineTotal
  }

  if (lines.length === 0) return null

  return {
    id: `mock-cart-${stored.id}`,
    checkoutUrl: null,
    totalQuantity,
    lines,
    cost: {
      subtotalAmount: moneyFromAmount(subtotal, currencyCode),
      totalAmount: moneyFromAmount(subtotal, currencyCode),
      totalTaxAmount: null,
    },
  }
}

/* -------------------------------------------------------------------------- */
/* Validation helpers                                                         */
/* -------------------------------------------------------------------------- */

function isShortString(value: unknown, max = 240): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= max
}

function parseQuantity(value: unknown, min: number): number | null {
  if (typeof value !== 'number' || !Number.isInteger(value)) return null
  if (value < min || value > MAX_QUANTITY) return null
  return value
}

/* -------------------------------------------------------------------------- */
/* Server Actions                                                             */
/* -------------------------------------------------------------------------- */

export async function getCartAction(): Promise<Cart | null> {
  if (!isShopifyConfigured()) {
    return resolveMockCart(await readMockCartCookie())
  }

  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value
  if (!cartId) return null

  try {
    const cart = await getCart(cartId)
    if (!cart) cookieStore.delete(CART_COOKIE)
    return cart
  } catch (error) {
    console.error('[cart] Failed to load the Shopify cart:', error)
    return null
  }
}

export async function addToCartAction(input: {
  variantId: string
  quantity?: number
}): Promise<CartResult> {
  const variantId = input?.variantId
  const quantity = parseQuantity(input?.quantity ?? 1, 1)

  if (!isShortString(variantId) || quantity === null) {
    return { cart: null, error: 'Invalid item.' }
  }

  if (!isShopifyConfigured()) {
    const found = findMockVariant(variantId)
    if (!found) return { cart: null, error: 'This product is no longer available.' }
    if (!found.variant.availableForSale) {
      return {
        cart: null,
        error: `${found.product.title} (${found.variant.title}) is currently sold out.`,
      }
    }

    const stored = (await readMockCartCookie()) ?? { id: randomUUID(), lines: [] }
    const existing = stored.lines.find((line) => line.variantId === variantId)

    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, MAX_QUANTITY)
    } else {
      stored.lines.push({
        id: `mock-line-${randomUUID()}`,
        variantId,
        quantity,
      })
    }

    await writeMockCartCookie(stored)
    return { cart: resolveMockCart(stored), error: null }
  }

  try {
    const cookieStore = await cookies()
    const cartId = cookieStore.get(CART_COOKIE)?.value
    const lines = [{ merchandiseId: variantId, quantity }]

    let cart: Cart
    if (cartId) {
      try {
        cart = await cartLinesAdd(cartId, lines)
      } catch {
        // The stored cart has expired (or was completed) — start a fresh one.
        cart = await cartCreate(lines)
      }
    } else {
      cart = await cartCreate(lines)
    }

    cookieStore.set(CART_COOKIE, cart.id, COOKIE_OPTIONS)
    return { cart, error: null }
  } catch (error) {
    console.error('[cart] addToCartAction failed:', error)
    return { cart: null, error: GENERIC_ERROR }
  }
}

export async function updateCartLineAction(input: {
  lineId: string
  quantity: number
}): Promise<CartResult> {
  const lineId = input?.lineId
  const quantity = parseQuantity(input?.quantity, 1)

  if (!isShortString(lineId) || quantity === null) {
    return { cart: null, error: 'Invalid quantity.' }
  }

  if (!isShopifyConfigured()) {
    const stored = await readMockCartCookie()
    if (!stored) return { cart: null, error: null }

    const line = stored.lines.find((entry) => entry.id === lineId)
    if (!line) return { cart: resolveMockCart(stored), error: null }

    line.quantity = quantity
    await writeMockCartCookie(stored)
    return { cart: resolveMockCart(stored), error: null }
  }

  try {
    const cookieStore = await cookies()
    const cartId = cookieStore.get(CART_COOKIE)?.value
    if (!cartId) {
      return { cart: null, error: 'Your bag has expired. Please add the item again.' }
    }

    const cart = await cartLinesUpdate(cartId, [{ id: lineId, quantity }])
    return { cart, error: null }
  } catch (error) {
    console.error('[cart] updateCartLineAction failed:', error)
    return { cart: null, error: GENERIC_ERROR }
  }
}

export async function removeCartLineAction(input: { lineId: string }): Promise<CartResult> {
  const lineId = input?.lineId

  if (!isShortString(lineId)) {
    return { cart: null, error: 'Invalid item.' }
  }

  if (!isShopifyConfigured()) {
    const stored = await readMockCartCookie()
    if (!stored) return { cart: null, error: null }

    const nextCart: StoredMockCart = {
      ...stored,
      lines: stored.lines.filter((line) => line.id !== lineId),
    }
    await writeMockCartCookie(nextCart)
    return { cart: resolveMockCart(nextCart), error: null }
  }

  try {
    const cookieStore = await cookies()
    const cartId = cookieStore.get(CART_COOKIE)?.value
    if (!cartId) return { cart: null, error: null }

    const cart = await cartLinesRemove(cartId, [lineId])
    return { cart, error: null }
  } catch (error) {
    console.error('[cart] removeCartLineAction failed:', error)
    return { cart: null, error: GENERIC_ERROR }
  }
}

/** Empties the bag. Used by the demo checkout confirmation on the mock catalog. */
export async function clearCartAction(): Promise<CartResult> {
  if (!isShopifyConfigured()) {
    await writeMockCartCookie(null)
    return { cart: null, error: null }
  }

  try {
    const cookieStore = await cookies()
    const cartId = cookieStore.get(CART_COOKIE)?.value
    if (!cartId) return { cart: null, error: null }

    const current = await getCart(cartId)
    if (!current || current.lines.length === 0) return { cart: null, error: null }

    const cart = await cartLinesRemove(
      cartId,
      current.lines.map((line) => line.id),
    )
    return { cart, error: null }
  } catch (error) {
    console.error('[cart] clearCartAction failed:', error)
    return { cart: null, error: GENERIC_ERROR }
  }
}
