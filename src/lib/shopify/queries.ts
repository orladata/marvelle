import { isShopifyConfigured, normalizeProduct, shopifyFetch, type RawProduct } from './client'
import {
  getMockCollectionByHandle,
  getMockCollectionHandles,
  getMockProductByHandle,
  getMockProductHandles,
  getMockProducts,
  searchMockProducts,
} from './mock'
import type { Collection, Product } from './types'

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

const VARIANT_FRAGMENT = `
fragment ProductVariantFields on ProductVariant {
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
}
`

const PRODUCT_FRAGMENT = `
fragment ProductFields on Product {
  id
  handle
  title
  vendor
  description
  productType
  tags
  availableForSale
  featuredImage {
    ...ProductImageFields
  }
  images(first: 10) {
    nodes {
      ...ProductImageFields
    }
  }
  options {
    id
    name
    values
  }
  variants(first: 100) {
    nodes {
      ...ProductVariantFields
    }
  }
  priceRange {
    minVariantPrice {
      ...MoneyFields
    }
    maxVariantPrice {
      ...MoneyFields
    }
  }
}
`

const CATALOG_FRAGMENTS = [MONEY_FRAGMENT, IMAGE_FRAGMENT, VARIANT_FRAGMENT, PRODUCT_FRAGMENT].join(
  '\n',
)

export const PRODUCTS_QUERY = `
query Products($first: Int!, $query: String, $sortKey: ProductSortKeys, $reverse: Boolean) {
  products(first: $first, query: $query, sortKey: $sortKey, reverse: $reverse) {
    nodes {
      ...ProductFields
    }
  }
}
${CATALOG_FRAGMENTS}
`

export const COLLECTION_QUERY = `
query CollectionByHandle($handle: String!, $first: Int!) {
  collection(handle: $handle) {
    id
    handle
    title
    description
    products(first: $first) {
      nodes {
        ...ProductFields
      }
    }
  }
}
${CATALOG_FRAGMENTS}
`

export const PRODUCT_QUERY = `
query ProductByHandle($handle: String!) {
  product(handle: $handle) {
    ...ProductFields
  }
}
${CATALOG_FRAGMENTS}
`

export const SEARCH_QUERY = `
query SearchProducts($query: String!, $first: Int!) {
  predictiveSearch(query: $query, limit: $first, types: [PRODUCT], unavailableProducts: HIDE) {
    products {
      ...ProductFields
    }
  }
}
${CATALOG_FRAGMENTS}
`

/* -------------------------------------------------------------------------- */
/* Reads (with automatic mock fallback)                                       */
/* -------------------------------------------------------------------------- */

export type ProductSortKey = 'BEST_SELLING' | 'CREATED_AT' | 'PRICE' | 'TITLE' | 'RELEVANCE'

type RawCollection = {
  id: string
  handle: string
  title: string
  description: string
  products: { nodes: RawProduct[] }
}

export async function getProducts(
  options: { first?: number; query?: string; sortKey?: ProductSortKey } = {},
): Promise<Product[]> {
  const { first = 12, query, sortKey = 'BEST_SELLING' } = options

  if (!isShopifyConfigured()) {
    return getMockProducts(first)
  }

  try {
    const data = await shopifyFetch<{ products: { nodes: RawProduct[] } }>({
      query: PRODUCTS_QUERY,
      variables: { first, query: query ?? null, sortKey },
      tags: ['products'],
    })
    return data.products.nodes.map(normalizeProduct)
  } catch (error) {
    console.error('[shopify] getProducts failed — falling back to the mock catalog.', error)
    return getMockProducts(first)
  }
}

export async function getCollectionByHandle(
  handle: string,
  options: { first?: number } = {},
): Promise<Collection | null> {
  if (!isShopifyConfigured()) {
    return getMockCollectionByHandle(handle)
  }

  const first = options.first ?? 100

  try {
    const data = await shopifyFetch<{ collection: RawCollection | null }>({
      query: COLLECTION_QUERY,
      variables: { handle, first },
      tags: ['collections', 'products'],
    })

    if (data.collection) {
      return {
        id: data.collection.id,
        handle: data.collection.handle,
        title: data.collection.title,
        description: data.collection.description,
        products: data.collection.products.nodes.map(normalizeProduct),
      }
    }

    // "Shop All" can map to the full product feed when no such collection exists.
    if (handle === 'all') {
      const products = await getProducts({ first })
      return {
        id: 'gid://shopify/Collection/all',
        handle: 'all',
        title: 'Shop All',
        description:
          'The complete Marvelle collection — skin, hair, lips and complexion, distilled to the essential.',
        products,
      }
    }

    return null
  } catch (error) {
    console.error(
      `[shopify] getCollectionByHandle("${handle}") failed — falling back to the mock catalog.`,
      error,
    )
    return getMockCollectionByHandle(handle)
  }
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (!isShopifyConfigured()) {
    return getMockProductByHandle(handle)
  }

  try {
    const data = await shopifyFetch<{ product: RawProduct | null }>({
      query: PRODUCT_QUERY,
      variables: { handle },
      tags: ['products'],
    })
    return data.product ? normalizeProduct(data.product) : null
  } catch (error) {
    console.error(
      `[shopify] getProductByHandle("${handle}") failed — falling back to the mock catalog.`,
      error,
    )
    return getMockProductByHandle(handle)
  }
}

export async function searchProducts(query: string, limit = 6): Promise<Product[]> {
  const normalized = query.trim()
  if (!normalized) return []

  if (!isShopifyConfigured()) {
    return searchMockProducts(normalized, limit)
  }

  try {
    const data = await shopifyFetch<{ predictiveSearch: { products: RawProduct[] } }>({
      query: SEARCH_QUERY,
      variables: { query: normalized, first: limit },
      tags: ['products'],
      revalidate: 60,
    })
    return data.predictiveSearch.products.slice(0, limit).map(normalizeProduct)
  } catch (error) {
    console.error('[shopify] searchProducts failed — falling back to the mock catalog.', error)
    return searchMockProducts(normalized, limit)
  }
}

/**
 * Handles known at build time. With Shopify configured the catalog is fetched
 * at request time, so routes render dynamically and stay fresh via cache tags.
 */
export function getStaticCollectionHandles(): string[] {
  return isShopifyConfigured() ? [] : getMockCollectionHandles()
}

export function getStaticProductHandles(): string[] {
  return isShopifyConfigured() ? [] : getMockProductHandles()
}
