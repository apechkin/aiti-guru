export interface Product {
  id: number
  title: string
  category: string
  brand: string
  sku: string
  rating: number
  price: number
  thumbnail: string
}

export type SortField = 'title' | 'rating' | 'price'
export type SortOrder = 'asc' | 'desc'

export interface FetchProductsResult {
  products: Product[]
  total: number
}
