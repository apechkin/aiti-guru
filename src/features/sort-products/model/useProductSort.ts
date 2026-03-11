import { useRef, useState } from 'react'
import type { SortField, SortOrder } from '@/entities/product'

const SORT_BY_KEY = 'products_sort_by'
const SORT_ORDER_KEY = 'products_sort_order'

export function useProductSort(onReset?: () => void) {
  const [sortBy, setSortBy] = useState<SortField | null>(
    () => sessionStorage.getItem(SORT_BY_KEY) as SortField | null
  )
  const [sortOrder, setSortOrder] = useState<SortOrder>(
    () => (sessionStorage.getItem(SORT_ORDER_KEY) as SortOrder | null) ?? 'asc'
  )
  const onResetRef = useRef(onReset)
  onResetRef.current = onReset

  function handleSort(field: SortField) {
    let newOrder: SortOrder = 'asc'
    let newField: SortField | null = field

    if (sortBy === field) {
      if (sortOrder === 'asc') newOrder = 'desc'
      else newField = null
    }

    setSortBy(newField)
    setSortOrder(newOrder)
    onResetRef.current?.()

    if (newField) {
      sessionStorage.setItem(SORT_BY_KEY, newField)
      sessionStorage.setItem(SORT_ORDER_KEY, newOrder)
    } else {
      sessionStorage.removeItem(SORT_BY_KEY)
      sessionStorage.removeItem(SORT_ORDER_KEY)
    }
  }

  return { sortBy, sortOrder, handleSort }
}
