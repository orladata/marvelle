import { Plus } from 'lucide-react'
import Link from 'next/link'
import type { PolicyBlock, PolicyDocument as PolicyDocumentData, PolicySection } from '@/lib/legal/policies'

const EMAIL_PATTERN = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g

const CONTACT_LINKS = [
  { href: 'mailto:care@marvelle.com', label: 'care@marvelle.com' },
  { href: 'tel:+351220000000', label: '+351 220 000 000' },
]

function renderText(text: string) {
  return text.split(EMAIL_PATTERN).map((part, index) =>
    index % 2 === 1 ? (
      <a
        key={index}
        href={`mailto:${part}`}
        className="font-medium text-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-foreground/60"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

function ContentsList({ sections }: { sections: PolicySection[] }) {
  return (
    <ul className="flex flex-col">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="inline-flex min-h-11 items-center text-sm leading-snug text-foreground/70 transition-colors duration-150 ease-editorial hover:text-foreground lg:min-h-0 lg:py-1.5"
          >
            {section.heading}
          </a>
        </li>
      ))}
    </ul>
  )
}

function PolicyBlockView({ block }: { block: PolicyBlock }) {
  if (block.type === 'paragraph') {
    return (
      <p className="text-pretty text-sm leading-relaxed text-foreground/80 lg:text-base lg:leading-7">
        {renderText(block.text)}
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2.5">
      {block.items.map((item, index) => (
        <li
          key={index}
          className="relative pl-5 text-pretty text-sm leading-relaxed text-foreground/80 lg:text-base lg:leading-7"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-[0.62em] size-1 bg-foreground/70 lg:top-[0.72em]"
          />
          {item.label ? (
            <>
              <span className="font-medium text-foreground">{item.label}</span>
              {' — '}
              {renderText(item.text)}
            </>
          ) : (
            renderText(item.text)
          )}
        </li>
      ))}
    </ul>
  )
}

export function PolicyDocument({
  document,
  companions,
}: {
  document: PolicyDocumentData
  companions: { label: string; href: string }[]
}) {
  return (
    <article className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-14">
      <header className="flex flex-col gap-4 border-b border-border pb-10">
        <p className="eyebrow flex items-center gap-2 text-foreground">
          <span aria-hidden="true" className="size-1.5 bg-foreground" />
          {document.eyebrow}
        </p>
        <h1 className="max-w-[16ch] text-balance text-4xl font-medium tracking-tight lg:text-5xl">
          {document.title}
        </h1>
        <p className="max-w-[58ch] text-pretty text-sm leading-relaxed text-foreground/70 lg:text-base">
          {document.summary}
        </p>
        <p className="text-xs uppercase tracking-[0.08em] text-foreground/60">
          Last updated {document.updated}
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-3">
          {/* Mobile: collapsible contents */}
          <details className="group border-b border-border lg:hidden">
            <summary className="eyebrow flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 text-foreground [&::-webkit-details-marker]:hidden">
              On this page
              <Plus
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-200 ease-editorial group-open:rotate-45"
                strokeWidth={1.25}
              />
            </summary>
            <nav aria-label="On this page" className="pb-3">
              <ContentsList sections={document.sections} />
            </nav>
          </details>

          {/* Desktop: sticky contents */}
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:block lg:pt-10">
            <p className="eyebrow flex items-center gap-2 text-foreground/60">
              <span aria-hidden="true" className="size-1.5 bg-foreground/60" />
              On this page
            </p>
            <div className="mt-3">
              <ContentsList sections={document.sections} />
            </div>
          </nav>
        </aside>

        <div className="min-w-0 lg:col-span-9 lg:max-w-[74ch]">
          {document.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-24 border-b border-border py-8 lg:py-10"
            >
              <h2
                id={`${section.id}-heading`}
                className="text-balance text-xl font-medium tracking-tight sm:text-2xl"
              >
                {section.heading}
              </h2>
              <div className="mt-4 flex flex-col gap-4">
                {section.blocks.map((block, index) => (
                  <PolicyBlockView key={index} block={block} />
                ))}
              </div>
            </section>
          ))}

          <section
            aria-labelledby="policy-contact-heading"
            className="mt-10 flex flex-col gap-5 bg-foreground p-6 text-background lg:mt-12 lg:p-10"
          >
            <p className="eyebrow flex items-center gap-2 text-background/70">
              <span aria-hidden="true" className="size-1.5 bg-background/70" />
              Client Care
            </p>
            <h2
              id="policy-contact-heading"
              className="text-balance text-2xl font-medium tracking-tight lg:text-3xl"
            >
              {document.contactTitle}
            </h2>
            <p className="max-w-[52ch] text-pretty text-sm leading-relaxed text-background/80 lg:text-base">
              {document.contactNote}
            </p>
            <div className="flex flex-col items-start gap-1 text-sm">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-background underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-background/70"
                >
                  {link.label}
                </a>
              ))}
              <p className="text-background/70">Rua de Miragaia 24, 4050-387 Porto, Portugal</p>
            </div>
          </section>

          <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="eyebrow text-foreground/60">See also</p>
            <div className="flex flex-col items-start sm:flex-row sm:items-center sm:gap-6">
              {companions.map((companion) => (
                <Link
                  key={companion.href}
                  href={companion.href}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-foreground/60"
                >
                  {companion.label}
                </Link>
              ))}
              <Link
                href="/client-care"
                className="inline-flex min-h-11 items-center text-sm font-medium text-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-foreground/60"
              >
                Client Care
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
