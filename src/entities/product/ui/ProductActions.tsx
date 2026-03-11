import { Plus, CircleEllipsis } from 'lucide-react'

interface ProductActionsProps {
  onAdd?: () => void
  onMore?: () => void
}

export function ProductActions({ onAdd, onMore }: ProductActionsProps) {
  return (
    <div className="flex w-[133px] items-center gap-8">
      <button
        aria-label="Добавить товар"
        onClick={onAdd}
        className="bg-primary hover:bg-primary-hover relative flex min-h-[28px] w-[52px] max-w-[52px] cursor-pointer items-center justify-center rounded-[23px] p-1 text-white transition"
      >
        <Plus size={24} aria-hidden="true" />
      </button>
      <button
        aria-label="Дополнительные действия"
        onClick={onMore}
        className="text-table-header block min-h-8 w-8 max-w-8 cursor-pointer overflow-hidden hover:text-gray-700"
      >
        <CircleEllipsis size={32} aria-hidden="true" />
      </button>
    </div>
  )
}
