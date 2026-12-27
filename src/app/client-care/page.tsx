import { Plus } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Client Care',
  description:
    'Marvelle client care — shipping, returns, contact details and answers to the most common questions about our formulas and orders.',
}

const FAQS = [
  {
    question: 'Where are Marvelle formulas made?',
    answer:
      'Every formula is developed and filled in small batches in our laboratory in Porto, Portugal, with EU-sourced ingredients and recyclable glass packaging.',
  },
  {
    question: 'Are the products suitable for sensitive skin?',
    answer:
      'All formulas are dermatologically tested and fragrance-free except our lip products, which carry a light natural vanilla note. If you are unsure, patch-test on the inner forearm for 48 hours.',
  },
  {
    question: 'Can I change my order after placing it?',
    answer:
      'Orders can be amended within 2 hours of confirmation. Email care@marvelle.com with your order number and we will do our best to help.',
  },
  {
    question: 'Do you ship outside the European Union?',
    answer:
      'We currently ship across the EU and the UK. Duties are included for EU destinations; UK orders are sent DDP so there is nothing to pay on delivery.',
  },
]

export default function ClientCarePage() {
  return (
    <div className="mx-auto w-full max-w-[900px] px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-14">
      <header className="flex flex-col gap-4 border-b border-border pb-10">
        <p className="eyebrow flex items-center gap-2 text-muted-foreground">
          <span aria-hidden="true" className="size-1.5 bg-foreground" />
          Client Care
        </p>
        <h1 className="text-balance text-4xl font-medium tracking-tight lg:text-5xl">
          Care, considered.
        </h1>
        <p className="max-w-[58ch] text-pretty text-sm leading-relaxed text-muted-foreground lg:text-base">
          Everything you need to know about receiving, using and returning your Marvelle
          ritual — or reach a person directly at our Porto studio.
        </p>
      </header>

      <section
        id="shipping-returns"
        aria-labelledby="shipping-returns-heading"
        className="flex scroll-mt-24 flex-col gap-4 border-b border-border py-10"
      >
        <h2
          id="shipping-returns-heading"
          className="text-balance text-2xl font-medium tracking-tight"
        >
          Shipping &amp; Returns
        </h2>
        <p className="max-w-[68ch] text-pretty text-sm leading-relaxed text-muted-foreground">
          Complimentary shipping on all orders over €120. Orders leave our Porto studio within
          1–2 business days and arrive in 2–4 business days across Portugal and the EU, in
          recyclable packaging with two complimentary samples.
        </p>
        <p className="max-w-[68ch] text-pretty text-sm leading-relaxed text-muted-foreground">
          If a formula is not right for you, request a return within 30 days of delivery
          provided the product is at least 50% full. Email{' '}
          <a
            href="mailto:care@marvelle.com"
            className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
          >
            care@marvelle.com
          </a>{' '}
          and our client care team will arrange a prepaid return label and refund within 5
          business days of receipt.
        </p>
        <p className="text-sm text-muted-foreground">
          <Link
            href="/legal/refund-policy"
            className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
          >
            Read the full Refund Policy
          </Link>
        </p>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="flex scroll-mt-24 flex-col gap-4 border-b border-border py-10"
      >
        <h2 id="contact-heading" className="text-balance text-2xl font-medium tracking-tight">
          Contact
        </h2>
        <p className="max-w-[60ch] text-pretty text-sm leading-relaxed text-muted-foreground">
          Our client care team replies Monday to Friday, 9:00–18:00 WEST, usually within one
          business day.
        </p>
        <div className="flex flex-col items-start gap-1">
          <a
            href="mailto:care@marvelle.com"
            className="inline-flex min-h-11 items-center text-sm text-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-muted-foreground"
          >
            care@marvelle.com
          </a>
          <a
            href="tel:+351220000000"
            className="inline-flex min-h-11 items-center text-sm text-foreground underline underline-offset-4 transition-colors duration-150 ease-editorial hover:text-muted-foreground"
          >
            +351 220 000 000
          </a>
          <p className="text-sm text-muted-foreground">
            Rua de Miragaia 24, 4050-387 Porto, Portugal
          </p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          How we collect and use your information is set out in our{' '}
          <Link
            href="/legal/privacy-policy"
            className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          , and the terms that apply when you shop with us are set out in our{' '}
          <Link
            href="/legal/terms-of-service"
            className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
          >
            Terms of Service
          </Link>
          .
        </p>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="flex scroll-mt-24 flex-col gap-4 py-10"
      >
        <h2 id="faq-heading" className="text-balance text-2xl font-medium tracking-tight">
          Frequently asked questions
        </h2>
        <div className="flex flex-col border-t border-border">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group border-b border-border">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform duration-200 ease-editorial group-open:rotate-45"
                  strokeWidth={1.25}
                />
              </summary>
              <p className="max-w-[68ch] pb-5 text-pretty text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Still have a question? Read more about{' '}
          <Link
            href="/account"
            className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
          >
            client accounts
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
