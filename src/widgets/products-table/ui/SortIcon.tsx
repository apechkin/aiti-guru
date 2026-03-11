import { ChevronsUpDown, ChevronUp, ChevronDown } from 'lucide-react'
import type { SortField, SortOrder } from '@/entities/product'

interface SortIconProps {
  field: SortField
  sortBy: SortField | null
  sortOrder: SortOrder
}

export function SortIcon({ field, sortBy, sortOrder }: SortIconProps) {
  if (sortBy !== field) return <ChevronsUpDown size={18} className="text-table-header" />
  if (sortOrder === 'asc') return <ChevronUp size={18} className="text-primary" />
  return <ChevronDown size={18} className="text-primary" />
}
