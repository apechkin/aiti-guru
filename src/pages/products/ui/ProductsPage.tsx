import { ProductsTable } from '@/widgets/products-table'

export function ProductsPage() {
  return (
    <div className="font-open-sans bg-surface flex min-h-screen flex-col gap-7.5 pt-5">
      <ProductsTable />
    </div>
  )
}
