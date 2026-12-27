import { HomeSections } from '@/components/sections/HomeSections'
import { getHomeSections } from '@/lib/sanity/queries'

export default async function HomePage() {
  const sections = await getHomeSections()

  return <HomeSections sections={sections} />
}
