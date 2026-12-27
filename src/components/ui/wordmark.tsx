import { cn } from '@/lib/utils'

/**
 * Inline SVG wordmark. `textLength` pins the letterforms to a precise width so
 * the mark stays geometric regardless of font loading state.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 124 16"
      role="img"
      aria-label="Marvelle"
      className={cn('h-4 w-auto text-current', className)}
      fill="currentColor"
    >
      <text
        x="0"
        y="12.5"
        textLength="124"
        lengthAdjust="spacing"
        fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
        fontSize="14"
        fontWeight="500"
      >
        MARVELLE
      </text>
    </svg>
  )
}
