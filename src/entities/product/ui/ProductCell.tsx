import { LazyImage } from '@/shared/ui/LazyImage'

interface ProductCellProps {
  thumbnail: string
  title: string
  category: string
}

export function ProductCell({ thumbnail, title, category }: ProductCellProps) {
  return (
    <div className="flex items-center gap-[18px]">
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg">
        <LazyImage src={thumbnail} alt={title} wrapperClassName="h-full w-full" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-col justify-center">
        <div className="font-cairo text-text-primary text-base leading-normal font-bold">{title}</div>
        <div className="font-cairo text-table-header text-sm leading-normal font-normal">
          {category}
        </div>
      </div>
    </div>
  )
}
