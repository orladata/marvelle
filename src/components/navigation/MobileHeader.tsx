import Link from 'next/link'
import { Wordmark } from '@/components/ui/wordmark'

/** Thin mobile header: the centred wordmark only. All actions live in the thumb bar. */
export function MobileHeader() {
  return (
    <header className="flex h-14 items-center justify-center border-b border-border bg-background lg:hidden">
      <Link
        href="/"
        aria-label="Marvelle — home"
        className="inline-flex h-11 items-center justify-center px-6"
      >
        <Wordmark className="h-[15px]" />
      </Link>
    </header>
  )
}
