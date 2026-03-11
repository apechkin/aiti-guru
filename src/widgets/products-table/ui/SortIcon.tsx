import { ChevronsUpDown, ChevronUp, ChevronDown } from 'lucide-react'
import type { SortField, SortOrder } from '@/entities/product'

interface SortIconProps {
  field: SortField
  sortBy: SortField | null
  sortOrder: SortOrder
}

export default function SortIcon({ field, sortBy, sortOrder }: SortIconProps) {
  if (sortBy !== field) return <ChevronsUpDown size={14} className="text-gray-400" />
  if (sortOrder === 'asc') return <ChevronUp size={14} className="text-indigo-600" />
  return <ChevronDown size={14} className="text-indigo-600" />
}
