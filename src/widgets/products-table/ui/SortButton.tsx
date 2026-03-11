import type { SortField, SortOrder } from '@/entities/product'
import { SortIcon } from './SortIcon'

interface SortButtonProps {
  field: SortField
  label: string
  sortBy: SortField | null
  sortOrder: SortOrder
  onSort: (field: SortField) => void
}

export function SortButton({ field, label, sortBy, sortOrder, onSort }: SortButtonProps) {
  return (
    <button
      onClick={() => onSort(field)}
      className={`flex cursor-pointer items-center gap-2 hover:text-primary-hover ${
        sortBy === field ? 'text-primary' : ''
      }`}
    >
      {label}
      <SortIcon field={field} sortBy={sortBy} sortOrder={sortOrder} />
    </button>
  )
}
