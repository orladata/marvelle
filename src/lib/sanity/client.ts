import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2025-01-01'

export function isSanityConfigured(): boolean {
  return Boolean(projectId)
}

const sanityClient = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
      stega: false,
    })
  : null

/** Sanity's CDN accepts transform parameters on the original asset URL. */
export function withSanityImageParams(url: string, width = 1600): string {
  if (!url.startsWith('https://cdn.sanity.io/')) return url
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}auto=format&fit=crop&w=${width}&q=80`
}

type SanityFetchOptions = {
  query: string
  params?: Record<string, unknown>
  tags?: string[]
  revalidate?: number
}

/**
 * GROQ fetch wired into Next.js caching. Every response carries the `sanity`
 * tag (plus any extra tags) so the revalidate webhook can clear it.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags = ['sanity'],
  revalidate = 300,
}: SanityFetchOptions): Promise<T> {
  if (!sanityClient) {
    throw new Error('Sanity environment variables are not configured.')
  }

  return sanityClient.fetch<T>(query, params, {
    next: { tags, revalidate },
  })
}
