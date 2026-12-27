import type { Cart, CartLine, Money, Product, ProductImage, ProductVariant } from './types'

const STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, '').replace(/\/$/, '')
const STOREFRONT_ACCESS_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN
const API_VERSION = process.env.SHOPIFY_API_VERSION ?? '2025-10'

export function isShopifyConfigured(): boolean {
  return Boolean(STORE_DOMAIN && STOREFRONT_ACCESS_TOKEN)
}

function storefrontEndpoint(): string {
  return `https://${STORE_DOMAIN}/api/${API_VERSION}/graphql.json`
}

export class ShopifyRequestError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message)
    this.name = 'ShopifyRequestError'
  }
}

type ShopifyFetchOptions = {
  query: string
  variables?: Record<string, unknown>
  tags?: string[]
  revalidate?: number
  cache?: RequestCache
}

/**
 * Typed POST wrapper for the Shopify Storefront GraphQL API.
 * Read requests participate in Next.js caching through `next.tags`, which the
 * revalidate webhook clears with `revalidateTag`.
 */
export async function shopifyFetch<T>({
  query,
  variables = {},
  tags = ['products'],
  revalidate = 300,
  cache,
}: ShopifyFetchOptions): Promise<T> {
  if (!isShopifyConfigured()) {
    throw new ShopifyRequestError('Shopify environment variables are not configured.')
  }

  const init: RequestInit & { next?: { tags: string[]; revalidate: number } } = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_ACCESS_TOKEN as string,
    },
    body: JSON.stringify({ query, variables }),
    ...(cache ? { cache } : { next: { tags, revalidate } }),
  }

  const response = await fetch(storefrontEndpoint(), init)

  if (!response.ok) {
    throw new ShopifyRequestError(
      `Shopify Storefront API responded with status ${response.status}`,
      response.status,
    )
  }

  const payload = (await response.json()) as {
    data?: T
    errors?: { message: string }[]
  }

  if (payload.errors?.length) {
    throw new ShopifyRequestError(payload.errors.map((error) => error.message).join('; '))
  }

  if (!payload.data) {
    throw new ShopifyRequestError('Shopify Storefront API returned an empty response.')
  }

  return payload.data
}

/* -------------------------------------------------------------------------- */
/* Raw Storefront shapes + normalizers                                        */
/* -------------------------------------------------------------------------- */

type RawMoney = {
  amount: string
  currencyCode: string
}

type RawImage = {
  url: string
  altText?: string | null
  width?: number | null
  height?: number | null
}

type RawSelectedOption = {
  name: string
  value: string
}

type RawVariant = {
  id: string
  title: string
  availableForSale: boolean
  selectedOptions: RawSelectedOption[]
  price: RawMoney
  compareAtPrice?: RawMoney | null
  image?: RawImage | null
}

export type RawProduct = {
  id: string
  handle: string
  title: string
  vendor: string
  description: string
  productType: string
  tags: string[]
  availableForSale: boolean
  featuredImage?: RawImage | null
  images: { nodes: RawImage[] }
  options: { id: string; name: string; values: string[] }[]
  variants: { nodes: RawVariant[] }
  priceRange: {
    minVariantPrice: RawMoney
    maxVariantPrice: RawMoney
  }
}

type RawCartLine = {
  id: string
  quantity: number
  cost: { totalAmount: RawMoney }
  merchandise: {
    id: string
    title: string
    availableForSale: boolean
    selectedOptions: RawSelectedOption[]
    price: RawMoney
    compareAtPrice?: RawMoney | null
    image?: RawImage | null
    product: {
      id: string
      handle: string
      title: string
      featuredImage?: RawImage | null
    }
  }
}

export type RawCart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: {
    subtotalAmount: RawMoney
    totalAmount: RawMoney
    totalTaxAmount?: RawMoney | null
  }
  lines: { nodes: RawCartLine[] }
}

function normalizeMoney(money: RawMoney): Money {
  return { amount: money.amount, currencyCode: money.currencyCode }
}

function normalizeImage(image: RawImage | null | undefined): ProductImage | null {
  if (!image?.url) return null
  return {
    url: image.url,
    altText: image.altText ?? '',
    width: image.width ?? 0,
    height: image.height ?? 0,
  }
}

export function normalizeProduct(raw: RawProduct): Product {
  const images = raw.images.nodes
    .map((image) => normalizeImage(image))
    .filter((image): image is ProductImage => image !== null)

  const variants: ProductVariant[] = raw.variants.nodes.map((variant) => ({
    id: variant.id,
    title: variant.title,
    availableForSale: variant.availableForSale,
    selectedOptions: variant.selectedOptions.map((option) => ({
      name: option.name,
      value: option.value,
    })),
    price: normalizeMoney(variant.price),
    compareAtPrice: variant.compareAtPrice ? normalizeMoney(variant.compareAtPrice) : null,
    image: normalizeImage(variant.image),
  }))

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    vendor: raw.vendor,
    description: raw.description,
    productType: raw.productType,
    tags: raw.tags,
    availableForSale: raw.availableForSale,
    featuredImage: normalizeImage(raw.featuredImage) ?? images[0] ?? null,
    images,
    options: raw.options,
    variants,
    priceRange: {
      minVariantPrice: normalizeMoney(raw.priceRange.minVariantPrice),
      maxVariantPrice: normalizeMoney(raw.priceRange.maxVariantPrice),
    },
  }
}

function withOnlineStoreChannel(checkoutUrl: string): string {
  try {
    const url = new URL(checkoutUrl)
    if (!url.searchParams.has('channel')) {
      url.searchParams.set('channel', 'online_store')
    }
    return url.toString()
  } catch {
    return checkoutUrl
  }
}

export function normalizeCart(raw: RawCart | null | undefined): Cart | null {
  if (!raw) return null

  const lines: CartLine[] = raw.lines.nodes.map((line) => ({
    id: line.id,
    quantity: line.quantity,
    cost: { totalAmount: normalizeMoney(line.cost.totalAmount) },
    merchandise: {
      id: line.merchandise.id,
      title: line.merchandise.title,
      availableForSale: line.merchandise.availableForSale,
      selectedOptions: line.merchandise.selectedOptions.map((option) => ({
        name: option.name,
        value: option.value,
      })),
      price: normalizeMoney(line.merchandise.price),
      compareAtPrice: line.merchandise.compareAtPrice
        ? normalizeMoney(line.merchandise.compareAtPrice)
        : null,
      image: normalizeImage(line.merchandise.image),
      product: {
        id: line.merchandise.product.id,
        handle: line.merchandise.product.handle,
        title: line.merchandise.product.title,
        featuredImage: normalizeImage(line.merchandise.product.featuredImage),
      },
    },
  }))

  return {
    id: raw.id,
    checkoutUrl: raw.checkoutUrl ? withOnlineStoreChannel(raw.checkoutUrl) : null,
    totalQuantity: raw.totalQuantity,
    lines,
    cost: {
      subtotalAmount: normalizeMoney(raw.cost.subtotalAmount),
      totalAmount: normalizeMoney(raw.cost.totalAmount),
      totalTaxAmount: raw.cost.totalTaxAmount ? normalizeMoney(raw.cost.totalTaxAmount) : null,
    },
  }
}
