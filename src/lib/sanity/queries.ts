import { defineQuery } from 'next-sanity'
import { isSanityConfigured, sanityFetch, withSanityImageParams } from './client'
import { mockHomeSections, mockSiteSettings } from './mock'
import type {
  EditorialSplitBlock,
  HomeSection,
  MobileMenuItem,
  NavItem,
  SiteSettings,
} from './types'

/* -------------------------------------------------------------------------- */
/* GROQ documents                                                             */
/* -------------------------------------------------------------------------- */

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]{
    title,
    announcementMessages,
    freeShippingThreshold,
    currency,
    region,
    nav[]{
      label,
      href,
      columns[]{ title, links[]{ label, href } },
      banners[]{
        title,
        subtitle,
        href,
        "imageUrl": image.asset->url,
        "alt": coalesce(image.alt, "")
      }
    },
    mobileMenu[]{
      label,
      href,
      collectionHandle,
      "imageUrl": image.asset->url
    },
    footer{
      newsletterTitle,
      newsletterText,
      columns[]{ title, links[]{ label, href } }
    }
  }
`)

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    sections[]{
      _type,
      _key,
      _type == "heroSection" => {
        eyebrow,
        title,
        subtitle,
        cta{ label, href },
        textColor,
        media{
          type,
          "imageUrl": image.asset->url,
          "videoUrl": video.asset->url,
          "alt": coalesce(image.alt, "")
        }
      },
      _type == "productGridSection" => {
        title,
        subtitle,
        collectionHandle,
        limit,
        cta{ label, href }
      },
      _type == "editorialSplitSection" => {
        blocks[]{
          title,
          subtitle,
          cta{ label, href },
          "imageUrl": image.asset->url,
          "alt": coalesce(image.alt, "")
        }
      }
    }
  }
`)

/* -------------------------------------------------------------------------- */
/* Raw shapes + adapters                                                      */
/* -------------------------------------------------------------------------- */

type RawLink = { label: string; href: string } | null

type RawSiteSettings = {
  title?: string | null
  announcementMessages?: (string | null)[] | null
  freeShippingThreshold?: number | null
  currency?: string | null
  region?: string | null
  nav?: {
    label?: string | null
    href?: string | null
    columns?: { title?: string | null; links?: (RawLink | null)[] | null }[] | null
    banners?: {
      title?: string | null
      subtitle?: string | null
      href?: string | null
      imageUrl?: string | null
      alt?: string | null
    }[] | null
  }[] | null
  mobileMenu?: {
    label?: string | null
    href?: string | null
    collectionHandle?: string | null
    imageUrl?: string | null
  }[] | null
  footer?: {
    newsletterTitle?: string | null
    newsletterText?: string | null
    columns?: { title?: string | null; links?: (RawLink | null)[] | null }[] | null
  } | null
}

type RawHomePage = {
  sections?: ({
    _type?: string | null
    _key?: string | null
    eyebrow?: string | null
    title?: string | null
    subtitle?: string | null
    cta?: RawLink
    textColor?: string | null
    collectionHandle?: string | null
    limit?: number | null
    media?: {
      type?: string | null
      imageUrl?: string | null
      videoUrl?: string | null
      alt?: string | null
    } | null
    blocks?: {
      title?: string | null
      subtitle?: string | null
      cta?: RawLink
      imageUrl?: string | null
      alt?: string | null
    }[] | null
  } | null)[] | null
}

function adaptLinks(links: (RawLink | null)[] | null | undefined) {
  return (links ?? [])
    .filter((link): link is { label: string; href: string } => Boolean(link?.label && link?.href))
    .map((link) => ({ label: link.label, href: link.href }))
}

function adaptCta(cta: RawLink | undefined) {
  return cta?.label && cta?.href ? { label: cta.label, href: cta.href } : null
}

function adaptSiteSettings(raw: RawSiteSettings): SiteSettings {
  const nav: NavItem[] = (raw.nav ?? [])
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.label && item?.href))
    .map((item) => ({
      label: item.label as string,
      href: item.href as string,
      columns: (item.columns ?? [])
        .filter((column): column is NonNullable<typeof column> =>
          Boolean(column?.title && column.links?.length),
        )
        .map((column) => ({
          title: column.title as string,
          links: adaptLinks(column.links),
        })),
      banners: (item.banners ?? [])
        .filter((banner): banner is NonNullable<typeof banner> =>
          Boolean(banner?.title && banner?.href && banner?.imageUrl),
        )
        .map((banner) => ({
          title: banner.title as string,
          subtitle: banner.subtitle ?? null,
          href: banner.href as string,
          imageUrl: withSanityImageParams(banner.imageUrl as string, 900),
          alt: banner.alt ?? '',
        })),
    }))

  const mobileMenu: MobileMenuItem[] = (raw.mobileMenu ?? [])
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.label))
    .map((item) => ({
      label: item.label as string,
      href: item.href ?? null,
      collectionHandle: item.collectionHandle ?? null,
      imageUrl: item.imageUrl ? withSanityImageParams(item.imageUrl, 160) : null,
    }))

  return {
    title: raw.title ?? mockSiteSettings.title,
    announcementMessages:
      raw.announcementMessages?.filter((message): message is string => Boolean(message)) ?? [],
    freeShippingThreshold: raw.freeShippingThreshold ?? mockSiteSettings.freeShippingThreshold,
    currency: raw.currency ?? mockSiteSettings.currency,
    region: raw.region ?? mockSiteSettings.region,
    nav: nav.length > 0 ? nav : mockSiteSettings.nav,
    mobileMenu: mobileMenu.length > 0 ? mobileMenu : mockSiteSettings.mobileMenu,
    footer: {
      newsletterTitle: raw.footer?.newsletterTitle ?? mockSiteSettings.footer.newsletterTitle,
      newsletterText: raw.footer?.newsletterText ?? mockSiteSettings.footer.newsletterText,
      columns: (raw.footer?.columns ?? [])
        .filter((column): column is NonNullable<typeof column> =>
          Boolean(column?.title && column.links?.length),
        )
        .map((column) => ({
          title: column.title as string,
          links: adaptLinks(column.links),
        })),
    },
  }
}

function adaptHomeSections(raw: RawHomePage): HomeSection[] {
  const sections: HomeSection[] = []

  ;(raw.sections ?? []).forEach((section, index) => {
    if (!section?._type) return
    const key = section._key ?? `${section._type}-${index}`

    if (section._type === 'heroSection') {
      const imageUrl = section.media?.imageUrl
      if (!section.title || !imageUrl) return
      sections.push({
        _type: 'heroSection',
        _key: key,
        eyebrow: section.eyebrow ?? null,
        title: section.title,
        subtitle: section.subtitle ?? null,
        cta: adaptCta(section.cta),
        textColor: section.textColor === 'white' ? 'white' : 'black',
        media: {
          type: section.media?.type === 'video' && section.media?.videoUrl ? 'video' : 'image',
          imageUrl: withSanityImageParams(imageUrl, 2200),
          videoUrl: section.media?.videoUrl ?? null,
          alt: section.media?.alt ?? '',
        },
      })
      return
    }

    if (section._type === 'productGridSection') {
      sections.push({
        _type: 'productGridSection',
        _key: key,
        title: section.title ?? null,
        subtitle: section.subtitle ?? null,
        collectionHandle: section.collectionHandle ?? 'all',
        limit: section.limit ?? 4,
        cta: adaptCta(section.cta),
      })
      return
    }

    if (section._type === 'editorialSplitSection') {
      const blocks: EditorialSplitBlock[] = (section.blocks ?? [])
        .filter((block): block is NonNullable<typeof block> =>
          Boolean(block?.title && block?.imageUrl),
        )
        .map((block) => ({
          title: block.title as string,
          subtitle: block.subtitle ?? null,
          cta: adaptCta(block.cta),
          imageUrl: withSanityImageParams(block.imageUrl as string, 1400),
          alt: block.alt ?? '',
        }))
      if (blocks.length > 0) {
        sections.push({ _type: 'editorialSplitSection', _key: key, blocks })
      }
    }
  })

  return sections
}

/* -------------------------------------------------------------------------- */
/* Reads (with automatic mock fallback)                                       */
/* -------------------------------------------------------------------------- */

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSanityConfigured()) {
    return mockSiteSettings
  }

  try {
    const raw = await sanityFetch<RawSiteSettings | null>({ query: SITE_SETTINGS_QUERY })
    return raw ? adaptSiteSettings(raw) : mockSiteSettings
  } catch (error) {
    console.error('[sanity] getSiteSettings failed — falling back to mock content.', error)
    return mockSiteSettings
  }
}

export async function getHomeSections(): Promise<HomeSection[]> {
  if (!isSanityConfigured()) {
    return mockHomeSections
  }

  try {
    const raw = await sanityFetch<RawHomePage | null>({ query: HOME_PAGE_QUERY })
    const sections = raw ? adaptHomeSections(raw) : []
    return sections.length > 0 ? sections : mockHomeSections
  } catch (error) {
    console.error('[sanity] getHomeSections failed — falling back to mock content.', error)
    return mockHomeSections
  }
}
