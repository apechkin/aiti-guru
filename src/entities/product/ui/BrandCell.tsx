interface BrandCellProps {
  brand: string | null | undefined
}

export function BrandCell({ brand }: BrandCellProps) {
  return (
    <span className="font-open-sans text-base leading-normal font-bold text-black">
      {brand ?? '—'}
    </span>
  )
}
