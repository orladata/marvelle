import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { NavItem } from '@/lib/sanity/types'

type MegaMenuProps = {
  item: NavItem
  onNavigate: () => void
  onMouseEnter?: () => void
}

/** Full-width desktop mega menu: link columns + two 4:5 editorial banners. */
export function MegaMenu({ item, onNavigate, onMouseEnter }: MegaMenuProps) {
  return (
    <div
      id="mega-menu"
      onMouseEnter={onMouseEnter}
      className="absolute inset-x-0 top-full animate-in border-b border-border bg-background fade-in duration-200"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-12 gap-10 px-6 py-10 xl:px-10">
        <div className="col-span-7 grid grid-cols-2 content-start gap-10">
          {item.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <p className="eyebrow flex items-center gap-2 text-muted-foreground">
                <span aria-hidden="true" className="size-1.5 bg-foreground" />
                {column.title}
              </p>
              <ul className="flex flex-col">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.href}`}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className="inline-flex h-11 items-center text-[13px] text-foreground transition-colors duration-150 ease-editorial hover:text-muted-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="col-span-5 grid grid-cols-2 gap-4">
          {item.banners.slice(0, 2).map((banner) => (
            <Link
              key={banner.title}
              href={banner.href}
              onClick={onNavigate}
              className="group flex flex-col gap-3"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={banner.imageUrl}
                  alt={banner.alt}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-200 ease-editorial group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <p className="eyebrow">{banner.title}</p>
                  {banner.subtitle && (
                    <p className="text-[13px] leading-snug text-muted-foreground">
                      {banner.subtitle}
                    </p>
                  )}
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.25}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
