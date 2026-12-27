import type { HomeSection, SiteSettings } from './types'

/**
 * Editorial content used whenever NEXT_PUBLIC_SANITY_PROJECT_ID is missing.
 * Mirrors the GROQ projections in `queries.ts` so the UI is source-agnostic.
 */
export const mockSiteSettings: SiteSettings = {
  title: 'Marvelle',
  announcementMessages: [
    'Complimentary shipping on orders over €120',
    'New — Hydra Veil Serum, the weightless daily ritual',
    'Two complimentary samples with every order',
  ],
  freeShippingThreshold: 120,
  currency: 'EUR',
  region: 'PT',
  nav: [
    {
      label: 'New',
      href: '/collection/new',
      columns: [],
      banners: [],
    },
    {
      label: 'Shop',
      href: '/collection/all',
      columns: [
        {
          title: 'Categories',
          links: [
            { label: 'Skincare', href: '/collection/skincare' },
            { label: 'Hair', href: '/collection/hair' },
            { label: 'Makeup', href: '/collection/makeup' },
            { label: 'Lips', href: '/collection/lips' },
          ],
        },
        {
          title: 'Discover',
          links: [
            { label: 'Shop All', href: '/collection/all' },
            { label: 'New Arrivals', href: '/collection/new' },
            { label: 'Best Sellers', href: '/collection/best-sellers' },
          ],
        },
      ],
      banners: [
        {
          title: 'The Hydration Edit',
          subtitle: 'Weightless water. Lasting comfort.',
          href: '/collection/skincare',
          imageUrl: '/images/editorial/hydration.png',
          alt: 'A frosted glass serum bottle lying in clear gel droplets',
        },
        {
          title: 'The Lip Edit',
          subtitle: 'Four shades. One velvet finish.',
          href: '/collection/lips',
          imageUrl: '/images/editorial/lips.png',
          alt: 'A deep red lipstick bullet beside a sculptural matte swatch',
        },
      ],
    },
    {
      label: 'Collections',
      href: '/collection/all',
      columns: [
        {
          title: 'Core Rituals',
          links: [
            { label: 'Skincare', href: '/collection/skincare' },
            { label: 'Hair', href: '/collection/hair' },
            { label: 'Makeup', href: '/collection/makeup' },
            { label: 'Lips', href: '/collection/lips' },
          ],
        },
        {
          title: 'Curated',
          links: [
            { label: 'Best Sellers', href: '/collection/best-sellers' },
            { label: 'New Arrivals', href: '/collection/new' },
            { label: 'Shop All', href: '/collection/all' },
          ],
        },
      ],
      banners: [
        {
          title: 'Nuit Ritual',
          subtitle: 'Overnight repair, quietly luminous.',
          href: '/product/nuit-repair-cream',
          imageUrl: '/images/editorial/night.png',
          alt: 'A matte black night cream jar on charcoal stone in a single beam of light',
        },
        {
          title: 'Silk & Satin',
          subtitle: 'Hair that looks lit from within.',
          href: '/product/silk-repair-oil',
          imageUrl: '/images/editorial/hair.png',
          alt: 'A glass hair oil bottle resting on draped ivory silk',
        },
      ],
    },
    {
      label: 'Editorial',
      href: '/collection/skincare',
      columns: [
        {
          title: 'Stories',
          links: [
            { label: 'The Hydration Edit', href: '/collection/skincare' },
            { label: 'The Lip Edit', href: '/collection/lips' },
            { label: 'The Hair Ritual', href: '/collection/hair' },
          ],
        },
        {
          title: 'Discover',
          links: [
            { label: 'New Arrivals', href: '/collection/new' },
            { label: 'Best Sellers', href: '/collection/best-sellers' },
            { label: 'Client Care', href: '/client-care' },
          ],
        },
      ],
      banners: [
        {
          title: 'Hydration, distilled',
          subtitle: 'The science of water-light skin.',
          href: '/product/hydra-veil-serum',
          imageUrl: '/images/editorial/hydration.png',
          alt: 'A frosted glass serum bottle lying in clear gel droplets',
        },
        {
          title: 'Silk, restored',
          subtitle: 'Five minutes to mirror shine.',
          href: '/collection/hair',
          imageUrl: '/images/editorial/hair.png',
          alt: 'A glass hair oil bottle resting on draped ivory silk',
        },
      ],
    },
  ],
  mobileMenu: [
    {
      label: 'New Arrivals',
      href: '/collection/new',
      collectionHandle: null,
      imageUrl: '/images/products/hydra-veil-serum-1.png',
    },
    {
      label: 'Best Sellers',
      href: '/collection/best-sellers',
      collectionHandle: null,
      imageUrl: '/images/products/velvet-matte-lipstick-1.png',
    },
    {
      label: 'Skincare',
      href: null,
      collectionHandle: 'skincare',
      imageUrl: '/images/products/nuit-repair-cream-1.png',
    },
    {
      label: 'Hair',
      href: null,
      collectionHandle: 'hair',
      imageUrl: '/images/products/satin-hair-mask-1.png',
    },
    {
      label: 'Makeup',
      href: null,
      collectionHandle: 'makeup',
      imageUrl: '/images/products/luminous-skin-tint-1.png',
    },
    {
      label: 'Lips',
      href: null,
      collectionHandle: 'lips',
      imageUrl: '/images/products/satin-lip-balm-1.png',
    },
    {
      label: 'Shop All',
      href: '/collection/all',
      collectionHandle: null,
      imageUrl: '/images/products/soft-focus-powder-1.png',
    },
  ],
  footer: {
    newsletterTitle: 'Letters from the laboratory',
    newsletterText:
      'Ritual notes, early access to new formulas and the occasional invitation.',
    columns: [
      {
        title: 'Shop',
        links: [
          { label: 'Skincare', href: '/collection/skincare' },
          { label: 'Hair', href: '/collection/hair' },
          { label: 'Makeup', href: '/collection/makeup' },
          { label: 'Lips', href: '/collection/lips' },
          { label: 'Shop All', href: '/collection/all' },
        ],
      },
      {
        title: 'Discover',
        links: [
          { label: 'New Arrivals', href: '/collection/new' },
          { label: 'Best Sellers', href: '/collection/best-sellers' },
          { label: 'Hydra Veil Serum', href: '/product/hydra-veil-serum' },
          { label: 'Velvet Matte Lipstick', href: '/product/velvet-matte-lipstick' },
        ],
      },
      {
        title: 'Client Care',
        links: [
          { label: 'Client Account', href: '/account' },
          { label: 'Shipping & Returns', href: '/client-care#shipping-returns' },
          { label: 'Contact', href: '/client-care#contact' },
          { label: 'FAQ', href: '/client-care#faq' },
          { label: 'Refund Policy', href: '/legal/refund-policy' },
          { label: 'Privacy Policy', href: '/legal/privacy-policy' },
          { label: 'Terms of Service', href: '/legal/terms-of-service' },
        ],
      },
    ],
  },
}

export const mockHomeSections: HomeSection[] = [
  {
    _type: 'heroSection',
    _key: 'hero-hydration',
    eyebrow: 'New — The Hydration Edit',
    title: 'Skin, distilled to its essence.',
    subtitle:
      'Weightless hydration in every drop. Meet Hydra Veil Serum, the new daily ritual for skin that looks rested and feels like itself.',
    cta: { label: 'Discover the edit', href: '/collection/skincare' },
    textColor: 'black',
    media: {
      type: 'image',
      imageUrl: '/images/editorial/hero.png',
      videoUrl: null,
      alt: 'Three minimalist skincare vessels on a pale plaster plinth in soft window light',
    },
  },
  {
    _type: 'productGridSection',
    _key: 'grid-new',
    title: 'New Arrivals',
    subtitle: 'The latest formulas to leave the Marvelle laboratory.',
    collectionHandle: 'new',
    limit: 4,
    cta: { label: 'View all', href: '/collection/new' },
  },
  {
    _type: 'editorialSplitSection',
    _key: 'editorial-split',
    blocks: [
      {
        title: 'The Hydration Edit',
        subtitle: 'Water-light serums for a plumped, dewy finish.',
        cta: { label: 'Shop skincare', href: '/collection/skincare' },
        imageUrl: '/images/editorial/hydration.png',
        alt: 'A frosted glass serum bottle lying in clear gel droplets',
      },
      {
        title: 'The Lip Edit',
        subtitle: 'Four velvet-matte shades, one confident stroke.',
        cta: { label: 'Shop lips', href: '/collection/lips' },
        imageUrl: '/images/editorial/lips.png',
        alt: 'A deep red lipstick bullet beside a sculptural matte swatch',
      },
    ],
  },
  {
    _type: 'productGridSection',
    _key: 'grid-best',
    title: 'Best Sellers',
    subtitle: 'The formulas our clients return to, season after season.',
    collectionHandle: 'best-sellers',
    limit: 4,
    cta: { label: 'View all', href: '/collection/best-sellers' },
  },
]
