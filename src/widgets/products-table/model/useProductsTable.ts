import { useCallback, useEffect, useState } from 'react'
import { fetchProducts } from '@/entities/product'
import type { Product } from '@/entities/product'
import { useProductSearch } from '@/features/search-products'
import { useProductSort } from '@/features/sort-products'
import { useProductPagination, PAGE_SIZE } from '@/features/product-pagination'

export function useProductsTable() {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [isLoading, setIsLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)

  const { page, setPage, totalPages, startItem, endItem, pageNumbers } = useProductPagination(total)
  const resetPage = useCallback(() => setPage(1), [setPage])
  const { searchInput, setSearchInput, search } = useProductSearch(resetPage)
  const { sortBy, sortOrder, handleSort } = useProductSort(resetPage)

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
