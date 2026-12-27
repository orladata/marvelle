import Link from 'next/link'
import { buttonClasses } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-[680px] flex-col items-center justify-center gap-5 px-6 py-20 text-center">
      <p className="eyebrow flex items-center gap-2 text-muted-foreground">
        <span aria-hidden="true" className="size-1.5 bg-foreground" />
        404
      </p>
      <h1 className="text-balance text-4xl font-medium tracking-tight lg:text-5xl">
        This page has been moved or never existed.
      </h1>
      <p className="max-w-[46ch] text-pretty text-sm leading-relaxed text-muted-foreground">
        Explore the collection to find your next ritual, or return to the Marvelle home page.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/collection/all" className={buttonClasses()}>
          Shop the collection
        </Link>
        <Link href="/" className={buttonClasses({ variant: 'outline' })}>
          Home
        </Link>
      </div>
    </div>
  )
}
