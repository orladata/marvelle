export type NavLink = {
  label: string
  href: string
}

export type NavColumn = {
  title: string
  links: NavLink[]
}

export type EditorialBanner = {
  title: string
  subtitle: string | null
  href: string
  imageUrl: string
  alt: string
}

export type NavItem = {
  label: string
  href: string
  columns: NavColumn[]
  banners: EditorialBanner[]
}

export type MobileMenuItem = {
  label: string
  href: string | null
  collectionHandle: string | null
  imageUrl: string | null
}

export type FooterColumn = {
  title: string
  links: NavLink[]
}

export type SiteSettings = {
  title: string
  announcementMessages: string[]
  freeShippingThreshold: number
  currency: string
  region: string
  nav: NavItem[]
  mobileMenu: MobileMenuItem[]
  footer: {
    newsletterTitle: string
    newsletterText: string
    columns: FooterColumn[]
  }
}

/* -------------------------------------------------------------------------- */
/* Home page builder                                                          */
/* -------------------------------------------------------------------------- */

export type HeroMedia = {
  type: 'image' | 'video'
  imageUrl: string
  videoUrl: string | null
  alt: string
}

export type HeroSectionData = {
  _type: 'heroSection'
  _key: string
  eyebrow: string | null
  title: string
  subtitle: string | null
  cta: NavLink | null
  textColor: 'black' | 'white'
  media: HeroMedia
}

export type ProductGridSectionData = {
  _type: 'productGridSection'
  _key: string
  title: string | null
  subtitle: string | null
  collectionHandle: string
  limit: number
  cta: NavLink | null
}

export type EditorialSplitBlock = {
  title: string
  subtitle: string | null
  cta: NavLink | null
  imageUrl: string
  alt: string
}

export type EditorialSplitSectionData = {
  _type: 'editorialSplitSection'
  _key: string
  blocks: EditorialSplitBlock[]
}

export type HomeSection = HeroSectionData | ProductGridSectionData | EditorialSplitSectionData
