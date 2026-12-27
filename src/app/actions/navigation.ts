'use server'

import { getCollectionByHandle } from '@/lib/shopify/queries'
import type { Collection } from '@/lib/shopify/types'

const HANDLE_PATTERN = /^[a-z0-9-]{1,80}$/

export async function getCollectionAction(handle: string): Promise<Collection | null> {
  if (typeof handle !== 'string' || !HANDLE_PATTERN.test(handle)) return null

  try {
    return await getCollectionByHandle(handle, { first: 6 })
  } catch (error) {
    console.error('[navigation] getCollectionAction failed:', error)
    return null
  }
}
