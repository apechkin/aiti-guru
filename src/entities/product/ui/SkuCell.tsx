interface SkuCellProps {
  sku: string
}

export function SkuCell({ sku }: SkuCellProps) {
  return (
    <span className="font-open-sans text-base leading-normal font-normal text-black">{sku}</span>
  )
}
