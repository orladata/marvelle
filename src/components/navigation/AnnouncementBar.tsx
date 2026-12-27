'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'

const ROTATION_MS = 5000

export function AnnouncementBar({ messages }: { messages: string[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const count = messages.length

  useEffect(() => {
    if (count <= 1 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, ROTATION_MS)

    return () => window.clearInterval(timer)
  }, [count, paused])

  if (count === 0) return null

  const activeIndex = index % count
  const goTo = (next: number) => setIndex((next + count) % count)

  return (
    <aside
      aria-label="Store announcements"
      className="relative flex h-[34px] items-center justify-center bg-foreground text-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative flex h-full w-full max-w-[1600px] items-center justify-center px-4">
        <p
          key={activeIndex}
          className="flex min-w-0 animate-in items-center justify-center gap-2 fade-in duration-200"
        >
          <span aria-hidden="true" className="size-1.5 shrink-0 bg-background" />
          <span className="truncate text-[11px] font-medium uppercase tracking-[0.1em]">
            {messages[activeIndex]}
          </span>
        </p>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous announcement"
              onClick={() => goTo(activeIndex - 1)}
              className="absolute left-2 top-0 hidden h-full w-10 items-center justify-center text-background/60 transition-colors duration-150 ease-editorial hover:text-background lg:flex xl:left-6"
            >
              <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              aria-label="Next announcement"
              onClick={() => goTo(activeIndex + 1)}
              className="absolute right-2 top-0 hidden h-full w-10 items-center justify-center text-background/60 transition-colors duration-150 ease-editorial hover:text-background lg:flex xl:right-6"
            >
              <ChevronRight aria-hidden="true" className="size-4" strokeWidth={1.25} />
            </button>
          </>
        )}
      </div>
    </aside>
  )
}
