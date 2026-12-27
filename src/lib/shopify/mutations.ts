import { isShopifyConfigured, normalizeCart, shopifyFetch, type RawCart } from './client'
import type { Cart } from './types'

export type CartLineInput = {
  merchandiseId: string
  quantity: number
}

export type CartLineUpdateInput = {
  id: string
  quantity: number
}

/* -------------------------------------------------------------------------- */
/* GraphQL documents                                                          */
/* -------------------------------------------------------------------------- */

const MONEY_FRAGMENT = `
fragment MoneyFields on MoneyV2 {
  amount
  currencyCode
}
`

const IMAGE_FRAGMENT = `
fragment ProductImageFields on Image {
  url
  altText
  width
  height
}
`

const CART_FRAGMENT = `
fragment CartFields on Cart {
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount {
      ...MoneyFields
    }
    totalAmount {
      ...MoneyFields
    }
    totalTaxAmount {
      ...MoneyFields
    }
  }
  lines(first: 100) {
    nodes {
      id
      quantity
      cost {
        totalAmount {
          ...MoneyFields
        }
      }
      merchandise {
        ... on ProductVariant {
          id
          title
          availableForSale
          selectedOptions {
            name
            value
          }
          price {
            ...MoneyFields
          }
          compareAtPrice {
            ...MoneyFields
          }
          image {
            ...ProductImageFields
          }
          product {
            id
            handle
            title
            featuredImage {
              ...ProductImageFields
            }
          }
        }
      }
    }
  }
}
`

const CART_FRAGMENTS = [MONEY_FRAGMENT, IMAGE_FRAGMENT, CART_FRAGMENT].join('\n')

export const CART_QUERY = `
query Cart($cartId: ID!) {
  cart(id: $cartId) {
    ...CartFields
  }
}
${CART_FRAGMENTS}
`

export const CART_CREATE_MUTATION = `
mutation CartCreate($lines: [CartLineInput!]) {
  cartCreate(input: { lines: $lines }) {
    cart {
      ...CartFields
    }
    userErrors {
      field
      message
    }
  }
}
${CART_FRAGMENTS}
`

export const CART_LINES_ADD_MUTATION = `
mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
  cartLinesAdd(cartId: $cartId, lines: $lines) {
    cart {
      ...CartFields
    }
    userErrors {
      field
      message
    }
  }
}
${CART_FRAGMENTS}
`

export const CART_LINES_UPDATE_MUTATION = `
mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
  cartLinesUpdate(cartId: $cartId, lines: $lines) {
    cart {
      ...CartFields
    }
    userErrors {
      field
      message
    }
  }
}
${CART_FRAGMENTS}
`

export const CART_LINES_REMOVE_MUTATION = `
mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
  cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
    cart {
      ...CartFields
    }
    userErrors {
      field
      message
    }
  }
}
${CART_FRAGMENTS}
`

/* -------------------------------------------------------------------------- */
/* Cart operations                                                            */
/* -------------------------------------------------------------------------- */

type CartUserError = {
  field: string[] | null
  message: string
}

type CartPayload = {
  cart: RawCart | null
  userErrors: CartUserError[]
}

function assertCart(payload: CartPayload | undefined, operation: string): Cart {
  if (!payload) {
    throw new Error(`Shopify returned no payload for ${operation}.`)
  }
  if (payload.userErrors.length > 0) {
    throw new Error(payload.userErrors[0].message)
  }
  const cart = normalizeCart(payload.cart)
  if (!cart) {
    throw new Error(`Shopify returned no cart for ${operation}.`)
  }
  return cart
}

const MUTATION_OPTIONS = { cache: 'no-store' as const }

export async function getCart(cartId: string): Promise<Cart | null> {
  if (!isShopifyConfigured()) return null

  const data = await shopifyFetch<{ cart: RawCart | null }>({
    query: CART_QUERY,
    variables: { cartId },
    ...MUTATION_OPTIONS,
  })

  return normalizeCart(data.cart)
}

export async function cartCreate(lines: CartLineInput[] = []): Promise<Cart> {
  const data = await shopifyFetch<{ cartCreate: CartPayload }>({
    query: CART_CREATE_MUTATION,
    variables: { lines },
    ...MUTATION_OPTIONS,
  })
  return assertCart(data.cartCreate, 'cartCreate')
}

export async function cartLinesAdd(cartId: string, lines: CartLineInput[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesAdd: CartPayload }>({
    query: CART_LINES_ADD_MUTATION,
    variables: { cartId, lines },
    ...MUTATION_OPTIONS,
  })
  return assertCart(data.cartLinesAdd, 'cartLinesAdd')
}

export async function cartLinesUpdate(
  cartId: string,
  lines: CartLineUpdateInput[],
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesUpdate: CartPayload }>({
    query: CART_LINES_UPDATE_MUTATION,
    variables: { cartId, lines },
    ...MUTATION_OPTIONS,
  })
  return assertCart(data.cartLinesUpdate, 'cartLinesUpdate')
}

export async function cartLinesRemove(cartId: string, lineIds: string[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesRemove: CartPayload }>({
    query: CART_LINES_REMOVE_MUTATION,
    variables: { cartId, lineIds },
    ...MUTATION_OPTIONS,
  })
  return assertCart(data.cartLinesRemove, 'cartLinesRemove')
}
