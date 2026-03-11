import { useEffect, useState, useCallback } from 'react'
import { fetchProducts } from '@/entities/product'
import type { Product, SortField, SortOrder } from '@/entities/product'
import { PAGE_SIZE, SORT_BY_KEY, SORT_ORDER_KEY } from './constants'

export function useProductsTable() {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [isLoading, setIsLoading] = useState(false)
  const [sortBy, setSortBy] = useState<SortField | null>(
    () => sessionStorage.getItem(SORT_BY_KEY) as SortField | null
  )
  const [sortOrder, setSortOrder] = useState<SortOrder>(
    () => (sessionStorage.getItem(SORT_ORDER_KEY) as SortOrder | null) ?? 'asc'
  )
  const [showModal, setShowModal] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput)
      setPage(1)
    }, 400)
    return () => clearTimeout(timer)
  }, [searchInput])

  const loadProducts = useCallback(async () => {
    setIsLoading(true)
    try {
      const result = await fetchProducts(page, search, sortBy, sortOrder, PAGE_SIZE)
      setProducts(result.products)
      setTotal(result.total)
    } finally {
      setIsLoading(false)
    }
  }, [page, search, sortBy, sortOrder])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  function handleSort(field: SortField) {
    let newOrder: SortOrder = 'asc'
    let newField: SortField | null = field

    if (sortBy === field) {
      if (sortOrder === 'asc') {
        newOrder = 'desc'
      } else {
        newField = null
      }
    }

    setSortBy(newField)
    setSortOrder(newOrder)
    setPage(1)

    if (newField) {
      sessionStorage.setItem(SORT_BY_KEY, newField)
      sessionStorage.setItem(SORT_ORDER_KEY, newOrder)
    } else {
      sessionStorage.removeItem(SORT_BY_KEY)
      sessionStorage.removeItem(SORT_ORDER_KEY)
    }
  }

  function toggleSelect(id: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleSelectAll() {
    if (selectedIds.size === products.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(products.map((p) => p.id)))
    }
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)
  const startItem = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const endItem = Math.min(page * PAGE_SIZE, total)

  const pageNumbers: number[] = []
  const maxPages = Math.min(totalPages, 5)
  for (let i = 1; i <= maxPages; i++) pageNumbers.push(i)

  return {
    products,
    total,
    page,
    setPage,
    searchInput,
    setSearchInput,
    selectedIds,
    isLoading,
    sortBy,
    sortOrder,
    showModal,
    setShowModal,
    toastVisible,
    setToastVisible,
    handleSort,
    toggleSelect,
    toggleSelectAll,
    loadProducts,
    totalPages,
    startItem,
    endItem,
    pageNumbers,
  }
}
