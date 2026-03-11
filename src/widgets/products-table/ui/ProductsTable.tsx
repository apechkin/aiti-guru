import { Search, RefreshCw, CirclePlus } from 'lucide-react'
import { Pagination, PaginationInfo } from '@/shared/ui/Pagination'
import { TableCheckbox } from '@/shared/ui/TableCheckbox'
import { ProgressBar } from '@/shared/ui/ProgressBar'
import { Toast } from '@/shared/ui/Toast'
import { AddProductModal } from '@/features/add-product'
import {
  ProductCell,
  BrandCell,
  SkuCell,
  RatingCell,
  PriceCell,
  ProductActions,
} from '@/entities/product'
import { useProductsTable } from '../model/useProductsTable'
import { TableEmptyRow } from './TableEmptyRow'
import { TableHeaderLabel } from './TableHeaderLabel'
import { SortButton } from './SortButton'

export function ProductsTable() {
  const {
    products,
    total,
    page,
    setPage,
    searchInput,
    setSearchInput,
    selectedIds,
    isLoading,
    sortBy,
    sortOrder,
    showModal,
    setShowModal,
    toastVisible,
    setToastVisible,
    handleSort,
    toggleSelect,
    toggleSelectAll,
    loadProducts,
    totalPages,
    startItem,
    endItem,
    pageNumbers,
  } = useProductsTable()

  return (
    <>
      <ProgressBar loading={isLoading} />

      {/* Sticky header */}
      <header className="bg-white">
        <div className="relative flex min-h-[105px] w-full max-w-[1920px] items-center justify-between gap-[10px] rounded-[10px] px-[30px]">
          <h1 className="font-cairo text-text-primary shrink-0 text-2xl leading-normal font-bold">
            Товары
          </h1>
          <div className="flex flex-1 items-center justify-center">
            <div className="bg-surface flex w-full max-w-[1023px] items-center gap-2 rounded-lg px-5 py-3">
              <Search size={24} className="shrink-0 text-text-muted" />
              <input
                aria-label="Поиск товаров"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Найти"
                className="font-inter text-text-primary w-full border-0 bg-transparent text-sm leading-6 font-normal outline-none placeholder:text-text-muted"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex shrink grow flex-col gap-10 bg-white p-[30px]">
        {/* Section header */}
        <div className="flex items-center justify-between">
          <h2 className="font-cairo text-subheading text-xl leading-none font-bold">Все позиции</h2>
          <div className="flex items-center gap-2">
            <button
              aria-label="Обновить список товаров"
              onClick={loadProducts}
              className="cursor-pointer rounded-lg p-[10px] text-gray-500 shadow-[inset_0_0_0_1px_#ececeb] transition hover:bg-gray-100 hover:text-gray-700"
            >
              <RefreshCw size={22} aria-hidden="true" />
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="bg-primary hover:bg-primary-hover flex cursor-pointer items-center gap-4 rounded-md px-5 py-[10px] text-sm font-medium text-white transition"
            >
              <CirclePlus size={22} />
              <span className="font-cairo text-sm font-semibold text-[#ebf3ea]">Добавить</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="scrollbar-thin-hover max-h-[428px] overflow-y-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="font-cairo sticky top-0 z-10 h-[73px] border-b border-gray-200 bg-white text-base font-bold">
                <th className="w-10 min-w-[40px] max-w-[40px] pl-4.5 py-3 text-left">
                  <TableCheckbox
                    checked={products.length > 0 && selectedIds.size === products.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="min-w-[250px] w-[20%] pl-5 py-3 text-left">
                  <TableHeaderLabel>Наименование</TableHeaderLabel>
                </th>
                <th className="pl-5 py-3 text-left">
                  <TableHeaderLabel>Вендор</TableHeaderLabel>
                </th>
                <th className="pl-5 py-3 text-left">
                  <TableHeaderLabel>Артикул</TableHeaderLabel>
                </th>
                <th className="text-table-header pl-5 py-3 text-left">
                  <SortButton field="rating" label="Оценка" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
                </th>
                <th className="text-table-header pl-5 py-3 text-left">
                  <SortButton field="price" label="Цена, Р" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
                </th>
                <th className="w-40 pl-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const isSelected = selectedIds.has(product.id)
                return (
                  <tr
                    key={product.id}
                    className={`h-[71px] border-b border-gray-100 transition last:border-0 hover:bg-gray-50 ${isSelected ? 'border-l-checkbox-checked border-l-3' : 'border-l-3 border-l-transparent'}`}
                  >
                    <td className="min-w-[40px] max-w-[40px] pl-4.5 text-left">
                      <TableCheckbox
                        checked={isSelected}
                        onChange={() => toggleSelect(product.id)}
                      />
                    </td>
                    <td className="pl-5">
                      <ProductCell
                        thumbnail={product.thumbnail}
                        title={product.title}
                        category={product.category}
                      />
                    </td>
                    <td className="pl-5">
                      <BrandCell brand={product.brand} />
                    </td>
                    <td className="pl-5">
                      <SkuCell sku={product.sku} />
                    </td>
                    <td className="pl-5">
                      <RatingCell rating={product.rating} />
                    </td>
                    <td className="pl-5">
                      <PriceCell price={product.price} />
                    </td>
                    <td className="pl-5">
                      <ProductActions onAdd={() => setShowModal(true)} />
                    </td>
                  </tr>
                )
              })}
              {!isLoading && products.length === 0 && <TableEmptyRow colSpan={7} />}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {total > 0 && (
          <div className="flex items-center justify-between">
            <PaginationInfo startItem={startItem} endItem={endItem} total={total} />
            <Pagination
              page={page}
              totalPages={totalPages}
              pageNumbers={pageNumbers}
              onPageChange={setPage}
            />
          </div>
        )}
      </main>

      {showModal && (
        <AddProductModal
          onClose={() => setShowModal(false)}
          onSuccess={() => setToastVisible(true)}
        />
      )}

      <Toast
        message="Товар успешно добавлен"
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </>
  )
}
