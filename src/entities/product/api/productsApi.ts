import type { Product, SortField, SortOrder } from '../model/types'

interface FetchProductsResult {
  products: Product[]
  total: number
}

export async function fetchProducts(
  page: number,
  search: string,
  sortBy: SortField | null,
  sortOrder: SortOrder,
  pageSize: number
): Promise<FetchProductsResult> {
  const skip = (page - 1) * pageSize
  const params = new URLSearchParams({
    limit: String(pageSize),
    skip: String(skip),
  })

  if (sortBy) {
    params.set('sortBy', sortBy)
    params.set('order', sortOrder)
  }

  const base = search.trim()
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}&`
    : 'https://dummyjson.com/products?'

  const response = await fetch(base + params.toString())
  const data = await response.json()

  return {
    products: data.products ?? [],
    total: data.total ?? 0,
  }
}
