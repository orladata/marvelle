import { timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

/**
 * Webhook endpoint for Shopify and Sanity change events.
 *
 *   POST /api/revalidate?secret=…            (query string)
 *   POST /api/revalidate  x-revalidate-secret: …  (header)
 *
 * On success every storefront cache tag is expired immediately:
 * products, collections and editorial content.
 */

const TAGS = ['products', 'collections', 'sanity'] as const

function secretsMatch(provided: string | null, expected: string): boolean {
  if (!provided) return false
  const providedBuffer = Buffer.from(provided, 'utf8')
  const expectedBuffer = Buffer.from(expected, 'utf8')
  if (providedBuffer.length !== expectedBuffer.length) return false
  return timingSafeEqual(providedBuffer, expectedBuffer)
}

export async function POST(request: Request) {
  const expectedSecret = process.env.REVALIDATE_SECRET
  if (!expectedSecret) {
    return NextResponse.json(
      { revalidated: false, error: 'Revalidation is not configured.' },
      { status: 500 },
    )
  }

  const url = new URL(request.url)
  const providedSecret =
    request.headers.get('x-revalidate-secret') ?? url.searchParams.get('secret')

  if (!secretsMatch(providedSecret, expectedSecret)) {
    return NextResponse.json(
      { revalidated: false, error: 'Invalid revalidation secret.' },
      { status: 401 },
    )
  }

  for (const tag of TAGS) {
    revalidateTag(tag, { expire: 0 })
  }

  return NextResponse.json({
    revalidated: true,
    tags: TAGS,
    revalidatedAt: new Date().toISOString(),
  })
}
