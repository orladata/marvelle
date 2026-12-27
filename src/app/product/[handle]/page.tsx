import { ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductPurchasePanel } from '@/components/product/ProductPurchasePanel'
import { getSiteSettings } from '@/lib/sanity/queries'
import {
  getProductByHandle,
  getProducts,
  getStaticProductHandles,
} from '@/lib/shopify/queries'

type ProductPageProps = {
  params: Promise<{ handle: string }>
}

const PRODUCT_TYPE_COLLECTIONS: Record<string, string> = {
  skincare: 'skincare',
  hair: 'hair',
  makeup: 'makeup',
  lips: 'lips',
}

function collectionHrefForType(productType: string): string | null {
  const slug = productType
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  const handle = PRODUCT_TYPE_COLLECTIONS[slug]
  return handle ? `/collection/${handle}` : null
}

function summaryOf(description: string): string {
  return description.split(/\n{2,}/)[0]?.replace(/\s+/g, ' ').trim() ?? ''
}

export async function generateStaticParams() {
  return getStaticProductHandles().map((handle) => ({ handle }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params
  const product = await getProductByHandle(handle)

  if (!product) {
    return { title: 'Product not found' }
  }

  const summary = summaryOf(product.description)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  return {
    title: product.title,
    description: summary,
    openGraph: {
      title: `${product.title} — Marvelle`,
      description: summary,
      type: 'website',
      ...(siteUrl && product.featuredImage
        ? {
            images: [
              {
                url: new URL(product.featuredImage.url, siteUrl).toString(),
                alt: product.featuredImage.altText || product.title,
              },
            ],
          }
        : {}),
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params
  const product = await getProductByHandle(handle)

  if (!product) notFound()

  const [settings, catalog] = await Promise.all([
    getSiteSettings(),
    getProducts({ first: 12 }),
  ])

  const others = catalog.filter((entry) => entry.handle !== product.handle)
  const related = [
    ...others.filter((entry) => entry.productType === product.productType),
    ...others.filter((entry) => entry.productType !== product.productType),
  ].slice(0, 4)

  const categoryHref = collectionHrefForType(product.productType)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: summaryOf(product.description),
    image: product.images.map((image) => image.url),
    brand: { '@type': 'Brand', name: product.vendor || 'Marvelle' },
    offers: product.variants.map((variant) => ({
      '@type': 'Offer',
      sku: variant.id,
      name: variant.title,
      price: variant.price.amount,
      priceCurrency: variant.price.currencyCode,
      availability: variant.availableForSale
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: `/product/${product.handle}`,
    })),
  }

  return (
    <article className="pb-28 lg:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <div className="mx-auto w-full max-w-[1600px] px-4 pt-3 sm:px-6 lg:px-10 lg:pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-muted-foreground"
        >
          <Link
            href="/"
            className="inline-flex h-11 items-center px-1 transition-colors duration-150 ease-editorial hover:text-foreground"
          >
            Home
          </Link>
          <ChevronRight aria-hidden="true" className="size-3" strokeWidth={1.25} />
          {categoryHref ? (
            <>
              <Link
                href={categoryHref}
                className="inline-flex h-11 items-center px-1 transition-colors duration-150 ease-editorial hover:text-foreground"
              >
                {product.productType}
              </Link>
              <ChevronRight aria-hidden="true" className="size-3" strokeWidth={1.25} />
            </>
          ) : (
            <span className="inline-flex h-11 items-center px-1">{product.productType}</span>
          )}
          <span aria-current="page" className="inline-flex h-11 items-center px-1 text-foreground">
            {product.title}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} title={product.title} />
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[92px]">
              <ProductPurchasePanel
                product={product}
                freeShippingThreshold={settings.freeShippingThreshold}
              />
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mx-auto mt-16 w-full max-w-[1600px] px-4 sm:px-6 lg:mt-24 lg:px-10"
        >
          <div className="mb-8 flex items-end justify-between gap-6 border-t border-border pt-10">
            <h2
              id="related-heading"
              className="text-balance text-2xl font-medium tracking-tight lg:text-3xl"
            >
              Complete the ritual
            </h2>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </article>
  )
}
