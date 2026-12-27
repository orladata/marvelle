export type Money = {
  amount: string
  currencyCode: string
}

export type ProductImage = {
  url: string
  altText: string
  width: number
  height: number
}

export type SelectedOption = {
  name: string
  value: string
}

export type ProductOption = {
  id: string
  name: string
  values: string[]
}

export type ProductVariant = {
  id: string
  title: string
  availableForSale: boolean
  selectedOptions: SelectedOption[]
  price: Money
  compareAtPrice: Money | null
  image: ProductImage | null
}

export type Product = {
  id: string
  handle: string
  title: string
  vendor: string
  description: string
  productType: string
  tags: string[]
  availableForSale: boolean
  featuredImage: ProductImage | null
  images: ProductImage[]
  options: ProductOption[]
  variants: ProductVariant[]
  priceRange: {
    minVariantPrice: Money
    maxVariantPrice: Money
  }
}

export type Collection = {
  id: string
  handle: string
  title: string
  description: string
  products: Product[]
}

export type CartLineMerchandise = ProductVariant & {
  product: {
    id: string
    handle: string
    title: string
    featuredImage: ProductImage | null
  }
}

export type CartLine = {
  id: string
  quantity: number
  cost: {
    totalAmount: Money
  }
  merchandise: CartLineMerchandise
}

export type Cart = {
  id: string
  /** Shopify hosted checkout URL. `null` when the store runs on the mock catalog. */
  checkoutUrl: string | null
  totalQuantity: number
  lines: CartLine[]
  cost: {
    subtotalAmount: Money
    totalAmount: Money
    totalTaxAmount: Money | null
  }
}
