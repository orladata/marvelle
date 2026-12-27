import type { HomeSection } from '@/lib/sanity/types'
import { EditorialSplitSection } from './EditorialSplitSection'
import { HeroSection } from './HeroSection'
import { ProductGridSection } from './ProductGridSection'

/** Modular page builder: maps Sanity `homePage.sections[]` to storefront sections. */
export function HomeSections({ sections }: { sections: HomeSection[] }) {
  return (
    <>
      {sections.map((section) => {
        switch (section._type) {
          case 'heroSection':
            return <HeroSection key={section._key} section={section} />
          case 'productGridSection':
            return <ProductGridSection key={section._key} section={section} />
          case 'editorialSplitSection':
            return <EditorialSplitSection key={section._key} section={section} />
          default:
            return null
        }
      })}
    </>
  )
}
