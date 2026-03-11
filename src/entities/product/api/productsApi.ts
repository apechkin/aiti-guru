import type { SortField, SortOrder, FetchProductsResult } from '../model/types'
import { API_BASE_URL } from '@/shared/config'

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
    ? `${API_BASE_URL}/products/search?q=${encodeURIComponent(search)}&`
    : `${API_BASE_URL}/products?`

  const response = await fetch(base + params.toString())
  const data = await response.json()

  return {
    products: data.products ?? [],
    total: data.total ?? 0,
  }
}
