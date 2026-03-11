import { formatPrice } from '@/shared/lib/format'

interface PriceCellProps {
  price: number
}

export function PriceCell({ price }: PriceCellProps) {
  const { integer, decimal } = formatPrice(price)

  return (
    <p className="text-left">
      <span className="font-roboto-mono text-base leading-[18px] font-normal text-text-primary">
        {integer}
      </span>
      <span className="font-roboto-mono text-base leading-[18px] font-normal text-text-muted">
        ,{decimal}
      </span>
    </p>
  )
}
