interface PaginationInfoProps {
  startItem: number
  endItem: number
  total: number
}

export function PaginationInfo({ startItem, endItem, total }: PaginationInfoProps) {
  return (
    <p className="text-lg font-normal">
      <span className="text-pagination-muted">Показано</span>{' '}
      <span className="text-subheading">
        {startItem}-{endItem}
      </span>{' '}
      <span className="text-pagination-muted">из</span>{' '}
      <span className="text-subheading">{total}</span>
    </p>
  )
}
