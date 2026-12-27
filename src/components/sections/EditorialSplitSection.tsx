import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { EditorialSplitSectionData } from '@/lib/sanity/types'

export function EditorialSplitSection({ section }: { section: EditorialSplitSectionData }) {
  return (
    <section aria-label="Editorial campaigns" className="grid gap-px bg-border md:grid-cols-2">
      {section.blocks.slice(0, 2).map((block) => {
        const content = (
          <>
            <Image
              src={block.imageUrl}
              alt={block.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-200 ease-editorial group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 text-background sm:p-7 lg:p-10">
              <h3 className="text-balance text-2xl font-medium tracking-tight lg:text-4xl">
                {block.title}
              </h3>
              {block.subtitle && (
                <p className="max-w-[38ch] text-pretty text-sm leading-relaxed text-background/85">
                  {block.subtitle}
                </p>
              )}
              {block.cta && (
                <span className="eyebrow inline-flex h-11 items-center gap-2 border-b border-background text-background">
                  {block.cta.label}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.25} />
                </span>
              )}
            </div>
          </>
        )

        if (block.cta) {
          return (
            <Link
              key={block.title}
              href={block.cta.href}
              className="group relative block aspect-[4/5] overflow-hidden bg-surface"
            >
              {content}
            </Link>
          )
        }

        return (
          <div
            key={block.title}
            className="group relative block aspect-[4/5] overflow-hidden bg-surface"
          >
            {content}
          </div>
        )
      })}
    </section>
  )
}
