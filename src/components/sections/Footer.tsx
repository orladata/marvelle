import { Plus } from 'lucide-react'
import Link from 'next/link'
import { Wordmark } from '@/components/ui/wordmark'
import type { FooterColumn, SiteSettings } from '@/lib/sanity/types'
import { NewsletterForm } from './NewsletterForm'
import { RegionSwitcher } from './RegionSwitcher'

function FooterLinks({ column }: { column: FooterColumn }) {
  return (
    <ul className="flex flex-col">
      {column.links.map((link) => (
        <li key={`${column.title}-${link.href}-${link.label}`}>
          <Link
            href={link.href}
            className="inline-flex h-11 items-center text-sm text-foreground transition-colors duration-150 ease-editorial hover:text-muted-foreground"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function FooterColumnBlock({ column }: { column: FooterColumn }) {
  return (
    <div>
      {/* Desktop: expanded column */}
      <div className="hidden lg:block">
        <p className="eyebrow flex items-center gap-2 text-muted-foreground">
          <span aria-hidden="true" className="size-1.5 bg-foreground" />
          {column.title}
        </p>
        <div className="mt-3">
          <FooterLinks column={column} />
        </div>
      </div>

      {/* Mobile: touch accordion */}
      <details className="group border-b border-border lg:hidden">
        <summary className="eyebrow flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          {column.title}
          <Plus
            aria-hidden="true"
            className="size-4 transition-transform duration-200 ease-editorial group-open:rotate-45"
            strokeWidth={1.25}
          />
        </summary>
        <div className="pb-3">
          <FooterLinks column={column} />
        </div>
      </details>
    </div>
  )
}

export function Footer({
  footer,
  currency,
  region,
}: {
  footer: SiteSettings['footer']
  currency: string
  region: string
}) {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
        {/* Newsletter */}
        <div className="grid gap-8 border-b border-border py-12 lg:grid-cols-2 lg:items-end lg:gap-16 lg:py-16">
          <div className="flex max-w-[540px] flex-col gap-3">
            <p className="eyebrow flex items-center gap-2 text-muted-foreground">
              <span aria-hidden="true" className="size-1.5 bg-foreground" />
              Newsletter
            </p>
            <h2 className="text-balance text-2xl font-medium tracking-tight lg:text-3xl">
              {footer.newsletterTitle}
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {footer.newsletterText}
            </p>
          </div>
          <NewsletterForm />
        </div>

        {/* Links */}
        <div className="grid gap-x-8 py-8 lg:grid-cols-12 lg:py-14">
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:gap-4">
            <Link
              href="/"
              aria-label="Marvelle — home"
              className="inline-flex h-11 w-fit items-center"
            >
              <Wordmark />
            </Link>
            <p className="max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              Minimal luxury for skin, hair and lips — formulated in small batches, made for
              the everyday ritual.
            </p>
          </div>
          <div className="lg:col-span-8 lg:grid lg:grid-cols-3 lg:gap-8">
            {footer.columns.map((column) => (
              <FooterColumnBlock key={column.title} column={column} />
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-2 border-t border-border py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            © {new Date().getFullYear()} Marvelle. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              Prices in {currency}
            </span>
            <RegionSwitcher currency={currency} region={region} />
          </div>
        </div>
      </div>
    </footer>
  )
}
