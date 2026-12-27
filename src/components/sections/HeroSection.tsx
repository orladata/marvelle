import Image from 'next/image'
import Link from 'next/link'
import { buttonClasses } from '@/components/ui/button'
import type { HeroSectionData } from '@/lib/sanity/types'
import { cn } from '@/lib/utils'

export function HeroSection({ section }: { section: HeroSectionData }) {
  const { media, textColor } = section
  const isVideo = media.type === 'video' && Boolean(media.videoUrl)
  const headingId = `hero-${section._key}`

  return (
    <section
      aria-labelledby={headingId}
      className="relative h-[calc(100svh-90px)] max-h-[860px] min-h-[520px] w-full overflow-hidden bg-surface lg:h-[calc(100svh-106px)]"
    >
      {isVideo ? (
        <video
          className="absolute inset-0 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={media.imageUrl}
          aria-hidden="true"
        >
          <source src={media.videoUrl as string} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={media.imageUrl}
          alt={media.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}

      {textColor === 'white' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
        />
      )}

      <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-4 pb-[calc(56px+env(safe-area-inset-bottom)+1.5rem)] sm:px-6 lg:px-10 lg:pb-14">
        <div
          className={cn(
            'flex max-w-[660px] flex-col items-start gap-4 lg:gap-5',
            textColor === 'white' ? 'text-background' : 'text-foreground',
          )}
        >
          {section.eyebrow && (
            <p className="eyebrow flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 bg-current" />
              {section.eyebrow}
            </p>
          )}
          <h1
            id={headingId}
            className="text-balance text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {section.title}
          </h1>
          {section.subtitle && (
            <p
              className={cn(
                'max-w-[46ch] text-pretty text-sm leading-relaxed lg:text-base',
                textColor === 'white' ? 'text-background/85' : 'text-foreground/75',
              )}
            >
              {section.subtitle}
            </p>
          )}
          {section.cta && (
            <Link
              href={section.cta.href}
              className={buttonClasses({
                variant: textColor === 'white' ? 'inverse' : 'outline',
              })}
            >
              {section.cta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
