import { ClerkProvider } from '@clerk/nextjs'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import type { ReactNode } from 'react'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { CartProvider } from '@/components/cart/CartProvider'
import { AnnouncementBar } from '@/components/navigation/AnnouncementBar'
import { DesktopHeader } from '@/components/navigation/DesktopHeader'
import { MobileHeader } from '@/components/navigation/MobileHeader'
import { MobileThumbBar } from '@/components/navigation/MobileThumbBar'
import { OverlayProvider } from '@/components/navigation/OverlayProvider'
import { Footer } from '@/components/sections/Footer'
import { getSiteSettings } from '@/lib/sanity/queries'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

const description =
  'Marvelle is a minimal luxury beauty house for skincare, hair and lips. Barrier-first formulas, velvet lipsticks and bare-skin makeup, made in small batches in Porto.'

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: 'Marvelle — Skin, hair and lips, distilled to the essential',
    template: '%s — Marvelle',
  },
  description,
  applicationName: 'Marvelle',
  keywords: [
    'Marvelle',
    'luxury skincare',
    'hydrating serum',
    'night cream',
    'hair mask',
    'matte lipstick',
    'minimal beauty',
  ],
  openGraph: {
    title: 'Marvelle — Skin, hair and lips, distilled to the essential',
    description,
    siteName: 'Marvelle',
    locale: 'en_GB',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings()

  return (
    <html lang="en" className={`${inter.variable} bg-background`}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ClerkProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.08em] focus:text-background"
          >
            Skip to content
          </a>

          <CartProvider freeShippingThreshold={settings.freeShippingThreshold}>
            <OverlayProvider mobileMenu={settings.mobileMenu}>
              <AnnouncementBar messages={settings.announcementMessages} />
              <DesktopHeader nav={settings.nav} />
              <MobileHeader />

              <main id="main">{children}</main>

              <Footer
                footer={settings.footer}
                currency={settings.currency}
                region={settings.region}
              />

              {/* Reserve room for the fixed thumb bar on mobile */}
              <div
                aria-hidden="true"
                className="h-[calc(56px+env(safe-area-inset-bottom))] lg:hidden"
              />

              <MobileThumbBar />
              <CartDrawer />
            </OverlayProvider>
          </CartProvider>

          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ClerkProvider>
      </body>
    </html>
  )
}
