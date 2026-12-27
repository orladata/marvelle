import type { Product } from '@/lib/shopify/types'
import { cn } from '@/lib/utils'
import { ProductCard } from './ProductCard'

export function ProductGrid({
  products,
  className,
  priorityCount = 0,
}: {
  products: Product[]
  className?: string
  priorityCount?: number
}) {
  return (
    <ul
      className={cn(
        'grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-4 xl:gap-x-6',
        className,
      )}
    >
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  )
}
