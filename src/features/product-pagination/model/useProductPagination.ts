import { useState } from 'react'

export const PAGE_SIZE = 20

export function useProductPagination(total: number) {
  const [page, setPage] = useState(1)

  const totalPages = Math.ceil(total / PAGE_SIZE)
  const startItem = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const endItem = Math.min(page * PAGE_SIZE, total)

  const half = Math.floor(5 / 2)
  let start = Math.max(1, page - half)
  const end = Math.min(totalPages, start + 5 - 1)
  start = Math.max(1, end - 5 + 1)
  const pageNumbers = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  return { page, setPage, totalPages, startItem, endItem, pageNumbers }
}
