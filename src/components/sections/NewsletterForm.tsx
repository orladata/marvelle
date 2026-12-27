'use client'

import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { cn } from '@/lib/utils'

type Status = 'idle' | 'error' | 'success'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <form className="flex w-full flex-col gap-3" onSubmit={handleSubmit} noValidate>
      <div className="flex">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          aria-invalid={status === 'error'}
          aria-describedby="newsletter-status"
          className={cn(
            'h-12 min-w-0 flex-1 border border-r-0 border-foreground bg-background px-4 text-sm text-foreground outline-none transition-colors duration-150 ease-editorial',
            status === 'error' && 'border-2 border-r-2',
          )}
        />
        <button
          type="submit"
          aria-label="Subscribe to the newsletter"
          className="flex size-12 shrink-0 items-center justify-center bg-foreground text-background transition-colors duration-150 ease-editorial hover:bg-primary-hover"
        >
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
        </button>
      </div>
      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className="min-h-[18px] text-xs leading-relaxed text-muted-foreground"
      >
        {status === 'error' && 'Please enter a valid email address.'}
        {status === 'success' && 'Thank you — welcome to the list.'}
        {status === 'idle' && 'One letter a month. Unsubscribe anytime.'}
      </p>
    </form>
  )
}
