import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  totalPages: number
  pageNumbers: number[]
  onPageChange: (page: number) => void
}

export function Pagination({
  page,
  totalPages,
  pageNumbers,
  onPageChange,
}: PaginationProps) {
  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="flex cursor-pointer items-center justify-center text-gray-500 transition hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex items-center gap-2">
        {pageNumbers.map((num) => (
          <button
            key={num}
            onClick={() => onPageChange(num)}
            className={`font-cairo flex min-h-[30px] w-[30px] cursor-pointer items-center justify-center rounded text-sm font-normal shadow-[0_20px_50px_0_rgba(0,0,0,0.12)] transition ${
              page === num
                ? 'bg-pagination-active text-white'
                : 'text-table-header border border-input-border hover:bg-gray-50'
            }`}
          >
            {num}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="flex cursor-pointer items-center justify-center text-gray-500 transition hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  )
}
