import type {
  Collection,
  Money,
  Product,
  ProductImage,
  ProductVariant,
} from './types'

/**
 * Complete mock catalog used whenever the Shopify environment variables are
 * not defined (and as a safety net if the Storefront API is unreachable).
 * Shapes mirror the normalized Storefront API output so components never know
 * which source they are rendering.
 */

const CURRENCY = 'EUR'

function money(amount: number): Money {
  return { amount: amount.toFixed(2), currencyCode: CURRENCY }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

type MockVariantSeed = {
  options: Record<string, string>
  price: number
  compareAtPrice?: number
  available?: boolean
}

type MockProductSeed = {
  handle: string
  title: string
  productType: 'Skincare' | 'Hair' | 'Makeup' | 'Lips'
  tags: string[]
  description: string
  images: {
    primary: string
    secondary: string
    primaryAlt: string
    secondaryAlt: string
  }
  options: { name: string; values: string[] }[]
  variants: MockVariantSeed[]
}

function buildProduct(seed: MockProductSeed): Product {
  const images: ProductImage[] = [
    {
      url: seed.images.primary,
      altText: seed.images.primaryAlt,
      width: 895,
      height: 1120,
    },
    {
      url: seed.images.secondary,
      altText: seed.images.secondaryAlt,
      width: 895,
      height: 1120,
    },
  ]

  const variants: ProductVariant[] = seed.variants.map((variantSeed) => {
    const selectedOptions = seed.options.map((option) => ({
      name: option.name,
      value: variantSeed.options[option.name],
    }))

    return {
      id: `gid://marvelle/ProductVariant/${seed.handle}-${selectedOptions
        .map((option) => slugify(option.value))
        .join('-')}`,
      title: selectedOptions.map((option) => option.value).join(' / '),
      availableForSale: variantSeed.available ?? true,
      selectedOptions,
      price: money(variantSeed.price),
      compareAtPrice:
        variantSeed.compareAtPrice != null ? money(variantSeed.compareAtPrice) : null,
      image: null,
    }
  })

  const prices = seed.variants.map((variant) => variant.price)

  return {
    id: `gid://marvelle/Product/${seed.handle}`,
    handle: seed.handle,
    title: seed.title,
    vendor: 'Marvelle',
    description: seed.description.trim(),
    productType: seed.productType,
    tags: seed.tags,
    availableForSale: variants.some((variant) => variant.availableForSale),
    featuredImage: images[0],
    images,
    options: seed.options.map((option) => ({
      id: `gid://marvelle/ProductOption/${seed.handle}-${slugify(option.name)}`,
      name: option.name,
      values: option.values,
    })),
    variants,
    priceRange: {
      minVariantPrice: money(Math.min(...prices)),
      maxVariantPrice: money(Math.max(...prices)),
    },
  }
}

const seeds: MockProductSeed[] = [
  {
    handle: 'hydra-veil-serum',
    title: 'Hydra Veil Serum',
    productType: 'Skincare',
    tags: ['new', 'best-sellers', 'hydrating'],
    description: `
A weightless daily serum that floods the skin with multi-weight hyaluronic acid and marine peptides. It absorbs on contact, leaving a satin, never-sticky finish that sits beautifully under makeup.

Key ingredients — Multi-weight hyaluronic acid, marine peptides, panthenol (pro-vitamin B5).

How to use — Apply two to three drops to cleansed skin, morning and evening. Follow with Nuit Repair Cream at night.
    `,
    images: {
      primary: '/images/products/hydra-veil-serum-1.png',
      secondary: '/images/products/hydra-veil-serum-2.png',
      primaryAlt: 'Hydra Veil Serum in a frosted glass dropper bottle on a pale grey studio backdrop',
      secondaryAlt: 'A glass pipette releasing a drop of clear serum onto a pale grey surface',
    },
    options: [{ name: 'Size', values: ['30 ml', '50 ml'] }],
    variants: [
      { options: { Size: '30 ml' }, price: 68 },
      { options: { Size: '50 ml' }, price: 98 },
    ],
  },
  {
    handle: 'velvet-matte-lipstick',
    title: 'Velvet Matte Lipstick',
    productType: 'Lips',
    tags: ['new', 'best-sellers'],
    description: `
A modern matte in a single stroke. Pigment is suspended in a cushioning blend of squalane and jojoba, so lips stay comfortable, never tight, with a soft-focus film that lasts through dinner.

Key ingredients — Squalane, jojoba seed oil, vitamin E.

How to use — Define the lip line first, then build colour toward the centre. Blot once for a stained finish.
    `,
    images: {
      primary: '/images/products/velvet-matte-lipstick-1.png',
      secondary: '/images/products/velvet-matte-lipstick-2.png',
      primaryAlt: 'Velvet Matte Lipstick in deep red, uncapped in a matte black case',
      secondaryAlt: 'A bold matte red lipstick swatch smeared on an ivory surface',
    },
    options: [{ name: 'Color', values: ['Rouge 01', 'Nude 02', 'Rosewood 03', 'Berry 04'] }],
    variants: [
      { options: { Color: 'Rouge 01' }, price: 36 },
      { options: { Color: 'Nude 02' }, price: 36 },
      { options: { Color: 'Rosewood 03' }, price: 36 },
      { options: { Color: 'Berry 04' }, price: 36, available: false },
    ],
  },
  {
    handle: 'nuit-repair-cream',
    title: 'Nuit Repair Cream',
    productType: 'Skincare',
    tags: ['new'],
    description: `
An overnight rebuilding cream with encapsulated retinal, ceramides and black tea ferment. Skin wakes smoother, firmer and quietly luminous.

Key ingredients — Encapsulated retinal 0.05%, ceramide complex, black tea ferment.

How to use — Warm one pearl between the fingertips and press into face and neck as the final step of your evening ritual. Begin twice weekly and build up as tolerated.
    `,
    images: {
      primary: '/images/products/nuit-repair-cream-1.png',
      secondary: '/images/products/nuit-repair-cream-2.png',
      primaryAlt: 'Nuit Repair Cream in a matte black ceramic jar on a pale grey backdrop',
      secondaryAlt: 'A sculpted swirl of rich white night cream on ivory stone',
    },
    options: [{ name: 'Size', values: ['50 ml'] }],
    variants: [{ options: { Size: '50 ml' }, price: 86 }],
  },
  {
    handle: 'satin-hair-mask',
    title: 'Satin Hair Mask',
    productType: 'Hair',
    tags: ['new', 'best-sellers'],
    description: `
A five-minute treatment that seals the cuticle with shea butter, hydrolysed silk and rice protein. Hair dries softer, smoother and visibly glass-bright.

Key ingredients — Shea butter, hydrolysed silk protein, rice amino acids.

How to use — After shampooing, work a generous spoonful through mid-lengths and ends. Leave for five minutes, then rinse with cool water.
    `,
    images: {
      primary: '/images/products/satin-hair-mask-1.png',
      secondary: '/images/products/satin-hair-mask-2.png',
      primaryAlt: 'Satin Hair Mask in a matte ivory jar with a black lid on a pale grey backdrop',
      secondaryAlt: 'A smooth wave of pearl-white hair mask swiped across pale grey glass',
    },
    options: [{ name: 'Size', values: ['200 ml', '400 ml'] }],
    variants: [
      { options: { Size: '200 ml' }, price: 54 },
      { options: { Size: '400 ml' }, price: 88 },
    ],
  },
  {
    handle: 'velvet-cleansing-balm',
    title: 'Velvet Cleansing Balm',
    productType: 'Skincare',
    tags: ['best-sellers'],
    description: `
A silken balm that melts into an oil to dissolve SPF, makeup and daily pollution, then rinses clean without stripping. Skin feels supple, cushioned and calm.

Key ingredients — Papaya enzyme, meadowfoam seed oil, oat lipids.

How to use — Massage a small amount onto dry skin, add warm water to emulsify, then rinse.
    `,
    images: {
      primary: '/images/products/velvet-cleansing-balm-1.png',
      secondary: '/images/products/velvet-cleansing-balm-2.png',
      primaryAlt: 'Velvet Cleansing Balm in a low frosted glass jar with a black lid',
      secondaryAlt: 'A creamy ivory cleansing balm swatch smeared on pale grey glass',
    },
    options: [{ name: 'Size', values: ['100 ml', '200 ml'] }],
    variants: [
      { options: { Size: '100 ml' }, price: 42 },
      { options: { Size: '200 ml' }, price: 68 },
    ],
  },
  {
    handle: 'luminous-skin-tint',
    title: 'Luminous Skin Tint',
    productType: 'Makeup',
    tags: ['new'],
    description: `
Breathable sheer coverage with a lit-from-within finish. A flexible fluid that blurs pores and lets skin look like skin.

Key ingredients — Niacinamide, glycerin, white tea extract.

How to use — Shake well and press one pump from the centre of the face outward. Layer where you want more coverage.
    `,
    images: {
      primary: '/images/products/luminous-skin-tint-1.png',
      secondary: '/images/products/luminous-skin-tint-2.png',
      primaryAlt: 'Luminous Skin Tint in a frosted glass bottle with a matte black pump',
      secondaryAlt: 'A smooth beige skin tint swatch smeared across pale grey glass',
    },
    options: [{ name: 'Color', values: ['01 Light', '02 Medium', '03 Deep', '04 Rich'] }],
    variants: [
      { options: { Color: '01 Light' }, price: 48 },
      { options: { Color: '02 Medium' }, price: 48 },
      { options: { Color: '03 Deep' }, price: 48 },
      { options: { Color: '04 Rich' }, price: 48 },
    ],
  },
  {
    handle: 'silk-repair-oil',
    title: 'Silk Repair Oil',
    productType: 'Hair',
    tags: [],
    description: `
A featherlight finishing oil pressed from camellia and argan. Three drops tame frizz, seal split ends and add a quiet mirror shine without weight.

Key ingredients — Camellia seed oil, argan oil, vitamin E.

How to use — Warm one to three drops between the palms and smooth through damp or dry ends. Avoid the roots.
    `,
    images: {
      primary: '/images/products/silk-repair-oil-1.png',
      secondary: '/images/products/silk-repair-oil-2.png',
      primaryAlt: 'Silk Repair Oil in a slim clear glass bottle with a matte black pump',
      secondaryAlt: 'A few drops of golden hair oil soaking into draped ivory silk',
    },
    options: [{ name: 'Size', values: ['50 ml'] }],
    variants: [{ options: { Size: '50 ml' }, price: 46 }],
  },
  {
    handle: 'eclat-eye-contour',
    title: 'Éclat Eye Contour',
    productType: 'Skincare',
    tags: [],
    description: `
A cooling eye cream with caffeine, peptides and Persian silk tree extract to visibly de-puff and brighten. The delicate contour looks rested, even after short nights.

Key ingredients — Caffeine, tripeptide complex, Persian silk tree extract.

How to use — Tap a rice-grain amount around the orbital bone morning and evening with the ring finger.
    `,
    images: {
      primary: '/images/products/eclat-eye-contour-1.png',
      secondary: '/images/products/eclat-eye-contour-2.png',
      primaryAlt: 'Éclat Eye Contour in a small frosted glass jar with a slim black lid',
      secondaryAlt: 'A pearl-sized dab of white eye contour cream on pale grey stone',
    },
    options: [{ name: 'Size', values: ['15 ml'] }],
    variants: [{ options: { Size: '15 ml' }, price: 58 }],
  },
  {
    handle: 'soft-focus-powder',
    title: 'Soft Focus Powder',
    productType: 'Makeup',
    tags: [],
    description: `
An ultra-fine pressed powder that diffuses light rather than flattening it. Sets makeup, softens shine and never looks chalky.

Key ingredients — Silica microspheres, rice starch.

How to use — Press lightly over the T-zone with a fluffy brush or powder puff. Build only where needed.
    `,
    images: {
      primary: '/images/products/soft-focus-powder-1.png',
      secondary: '/images/products/soft-focus-powder-2.png',
      primaryAlt: 'Soft Focus Powder in an open matte black compact showing pressed ivory powder',
      secondaryAlt: 'A soft dusting of translucent loose powder on a pale grey surface',
    },
    options: [{ name: 'Color', values: ['Translucent', 'Beige'] }],
    variants: [
      { options: { Color: 'Translucent' }, price: 38 },
      { options: { Color: 'Beige' }, price: 38 },
    ],
  },
  {
    handle: 'satin-lip-balm',
    title: 'Satin Lip Balm',
    productType: 'Lips',
    tags: [],
    description: `
A cushiony daily balm with shea butter, squalane and a whisper of colour. Twists up smoothly and leaves lips pillowy with a satin sheen.

Key ingredients — Shea butter, squalane, candelilla wax.

How to use — Apply straight from the stick whenever lips ask for it. Layer over lipstick to soften a matte finish.
    `,
    images: {
      primary: '/images/products/satin-lip-balm-1.png',
      secondary: '/images/products/satin-lip-balm-2.png',
      primaryAlt: 'Satin Lip Balm in a slim frosted glass stick with a matte black cap',
      secondaryAlt: 'A glossy translucent balm swipe smeared across pale grey glass',
    },
    options: [{ name: 'Color', values: ['Clear', 'Rose Tint'] }],
    variants: [
      { options: { Color: 'Clear' }, price: 28 },
      { options: { Color: 'Rose Tint' }, price: 28 },
    ],
  },
]

export const mockProducts: Product[] = seeds.map(buildProduct)

/** Curated display order used for the default grid on collection pages. */
const featuredOrder = [
  'hydra-veil-serum',
  'velvet-matte-lipstick',
  'nuit-repair-cream',
  'satin-hair-mask',
  'velvet-cleansing-balm',
  'luminous-skin-tint',
  'silk-repair-oil',
  'eclat-eye-contour',
  'soft-focus-powder',
  'satin-lip-balm',
]

const collections: {
  handle: string
  title: string
  description: string
  productHandles: string[]
}[] = [
  {
    handle: 'all',
    title: 'Shop All',
    description:
      'The complete Marvelle collection — skin, hair, lips and complexion, distilled to the essential.',
    productHandles: featuredOrder,
  },
  {
    handle: 'skincare',
    title: 'Skincare',
    description: 'Barrier-first formulas for cleansing, hydration and overnight repair.',
    productHandles: [
      'hydra-veil-serum',
      'nuit-repair-cream',
      'velvet-cleansing-balm',
      'eclat-eye-contour',
    ],
  },
  {
    handle: 'hair',
    title: 'Hair',
    description: 'Weightless care for silk-soft, mirror-shine lengths.',
    productHandles: ['satin-hair-mask', 'silk-repair-oil'],
  },
  {
    handle: 'makeup',
    title: 'Makeup',
    description: 'Bare-skin finishes, distilled to the essentials.',
    productHandles: ['luminous-skin-tint', 'soft-focus-powder'],
  },
  {
    handle: 'lips',
    title: 'Lips',
    description: 'Matte velvets and satin balms in considered shades.',
    productHandles: ['velvet-matte-lipstick', 'satin-lip-balm'],
  },
  {
    handle: 'new',
    title: 'New Arrivals',
    description: 'The latest formulas to leave the Marvelle laboratory.',
    productHandles: [
      'hydra-veil-serum',
      'velvet-matte-lipstick',
      'nuit-repair-cream',
      'luminous-skin-tint',
      'satin-hair-mask',
    ],
  },
  {
    handle: 'best-sellers',
    title: 'Best Sellers',
    description: 'The formulas our clients return to, season after season.',
    productHandles: [
      'velvet-cleansing-balm',
      'hydra-veil-serum',
      'velvet-matte-lipstick',
      'satin-hair-mask',
    ],
  },
]

function productByHandle(handle: string): Product | null {
  return mockProducts.find((product) => product.handle === handle) ?? null
}

export function getMockProducts(limit?: number): Product[] {
  const ordered = [...mockProducts].sort(
    (a, b) => featuredOrder.indexOf(a.handle) - featuredOrder.indexOf(b.handle),
  )
  return typeof limit === 'number' ? ordered.slice(0, limit) : ordered
}

export function getMockProductHandles(): string[] {
  return mockProducts.map((product) => product.handle)
}

export function getMockCollectionHandles(): string[] {
  return collections.map((collection) => collection.handle)
}

export function getMockProductByHandle(handle: string): Product | null {
  return productByHandle(handle)
}

export function getMockCollectionByHandle(handle: string): Collection | null {
  const collection = collections.find((entry) => entry.handle === handle)
  if (!collection) return null

  return {
    id: `gid://marvelle/Collection/${collection.handle}`,
    handle: collection.handle,
    title: collection.title,
    description: collection.description,
    products: collection.productHandles
      .map((productHandle) => productByHandle(productHandle))
      .filter((product): product is Product => product !== null),
  }
}

export function findMockVariant(
  variantId: string,
): { product: Product; variant: ProductVariant } | null {
  for (const product of mockProducts) {
    const variant = product.variants.find((entry) => entry.id === variantId)
    if (variant) return { product, variant }
  }
  return null
}

export function searchMockProducts(query: string, limit = 6): Product[] {
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  if (terms.length === 0) return []

  return mockProducts
    .map((product) => {
      const title = product.title.toLowerCase()
      const haystack = [
        title,
        product.productType,
        product.description,
        ...product.tags,
        ...product.variants.flatMap((variant) =>
          variant.selectedOptions.map((option) => option.value),
        ),
      ]
        .join(' ')
        .toLowerCase()

      if (!terms.every((term) => haystack.includes(term))) {
        return { product, score: -1 }
      }

      const score = terms.reduce(
        (total, term) =>
          total +
          (title.includes(term) ? 3 : 0) +
          (product.productType.toLowerCase().includes(term) ? 2 : 0),
        0,
      )

      return { product, score }
    })
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.product)
}
