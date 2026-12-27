'use server'

import { searchProducts } from '@/lib/shopify/queries'
import type { Product } from '@/lib/shopify/types'

const MAX_QUERY_LENGTH = 80
const RESULT_LIMIT = 6

export async function searchProductsAction(query: string): Promise<Product[]> {
  if (typeof query !== 'string') return []

  const normalized = query.trim().slice(0, MAX_QUERY_LENGTH)
  if (!normalized) return []

  try {
    return await searchProducts(normalized, RESULT_LIMIT)
  } catch (error) {
    console.error('[search] searchProductsAction failed:', error)
    return []
  }
}
