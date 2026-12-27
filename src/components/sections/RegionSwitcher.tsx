'use client'

import { ChevronDown } from 'lucide-react'
import { useMemo, useState } from 'react'

export function RegionSwitcher({
  currency,
  region,
}: {
  currency: string
  region: string
}) {
  const options = useMemo(() => {
    const primary = `${currency} / ${region}`
    return Array.from(new Set([primary, `${currency} / EU`]))
  }, [currency, region])

  const [value, setValue] = useState(options[0])

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Currency and region</span>
      <select
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="h-11 appearance-none bg-background pl-0 pr-7 text-[11px] font-medium uppercase tracking-[0.08em] text-foreground outline-none transition-colors duration-150 ease-editorial hover:text-muted-foreground"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-0 size-3.5 text-foreground"
        strokeWidth={1.25}
      />
    </label>
  )
}
