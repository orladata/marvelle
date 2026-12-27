import type { Metadata } from 'next'
import Link from 'next/link'
import { buttonClasses } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Client Account',
  description:
    'Client services at Marvelle — order assistance, invoices and returns. Online accounts arrive with our next release.',
}

export default function AccountPage() {
  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-[760px] flex-col justify-center gap-6 px-4 py-16 sm:px-6 lg:px-0 lg:py-24">
      <p className="eyebrow flex items-center gap-2 text-muted-foreground">
        <span aria-hidden="true" className="size-1.5 bg-foreground" />
        Client Services
      </p>
      <h1 className="text-balance text-4xl font-medium tracking-tight lg:text-5xl">
        Client Account
      </h1>
      <p className="max-w-[58ch] text-pretty text-sm leading-relaxed text-muted-foreground lg:text-base">
        Order history, saved addresses and one-tap reorders arrive with our next release. Until
        then, our client care team can help with orders, invoices, address changes and returns
        directly from the Porto studio.
      </p>

      <div className="flex flex-col gap-2 border-y border-border py-6">
        <p className="eyebrow text-muted-foreground">Talk to a person</p>
        <a
          href="mailto:care@marvelle.com"
          className="inline-flex min-h-11 w-fit items-center text-lg text-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-muted-foreground"
        >
          care@marvelle.com
        </a>
        <p className="text-sm text-muted-foreground">
          Monday to Friday, 9:00–18:00 WEST — replies within one business day.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link href="/client-care#shipping-returns" className={buttonClasses({ variant: 'outline' })}>
          Shipping &amp; Returns
        </Link>
        <Link href="/collection/all" className={buttonClasses()}>
          Shop the collection
        </Link>
      </div>
    </div>
  )
}
