import { Search, RefreshCw, Plus, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import { ProgressBar } from '@/shared/ui/ProgressBar'
import { Toast } from '@/shared/ui/Toast'
import { AddProductModal } from '@/features/add-product'
import { formatPrice } from '@/shared/lib/format/price'
import type { SortField } from '@/entities/product'
import { useProductsTable } from '../model/useProductsTable'
import SortIcon from './SortIcon'

export default function ProductsTable() {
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
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-6 px-6 py-4">
          <h1 className="shrink-0 text-xl font-bold text-gray-900">Товары</h1>
          <div className="relative mx-auto max-w-2xl flex-1">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400">
              <Search size={16} />
            </span>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Найти"
              className="w-full rounded-lg border-0 bg-gray-100 py-2 pr-4 pl-9 text-sm outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>
      </header>

      <main className="px-6 py-6">
        {/* Section header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">Все позиции</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={loadProducts}
              className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
              title="Обновить"
            >
              <RefreshCw size={18} />
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              <Plus size={16} />
              Добавить
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-white">
                <th className="w-10 px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={products.length > 0 && selectedIds.size === products.length}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300 accent-indigo-600"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                  <button
                    onClick={() => handleSort('title' as SortField)}
                    className={`flex cursor-pointer items-center gap-1 hover:text-gray-700 ${sortBy === 'title' ? 'text-indigo-600' : ''}`}
                  >
                    Наименование
                    <SortIcon field="title" sortBy={sortBy} sortOrder={sortOrder} />
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Вендор</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Артикул</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                  <button
                    onClick={() => handleSort('rating' as SortField)}
                    className={`flex cursor-pointer items-center gap-1 hover:text-gray-700 ${sortBy === 'rating' ? 'text-indigo-600' : ''}`}
                  >
                    Оценка
                    <SortIcon field="rating" sortBy={sortBy} sortOrder={sortOrder} />
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">
                  <button
                    onClick={() => handleSort('price' as SortField)}
                    className={`flex cursor-pointer items-center gap-1 hover:text-gray-700 ${sortBy === 'price' ? 'text-indigo-600' : ''}`}
                  >
                    Цена, Р
                    <SortIcon field="price" sortBy={sortBy} sortOrder={sortOrder} />
                  </button>
                </th>
                <th className="w-24 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const isSelected = selectedIds.has(product.id)
                return (
                  <tr
                    key={product.id}
                    className={`border-b border-gray-100 transition last:border-0 hover:bg-gray-50 ${isSelected ? 'border-l-2 border-l-indigo-600' : 'border-l-2 border-l-transparent'}`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(product.id)}
                        className="rounded border-gray-300 accent-indigo-600"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded bg-gray-200">
                          <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              ;(e.target as HTMLImageElement).style.display = 'none'
                            }}
                          />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{product.title}</div>
                          <div className="text-xs text-gray-400 capitalize">{product.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900">
                      {product.brand ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{product.sku}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          product.rating < 3 ? 'font-medium text-red-500' : 'text-gray-700'
                        }
                      >
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="text-gray-400">/5</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 tabular-nums">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-700">
                          <Plus size={14} />
                        </button>
                        <button className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:bg-gray-100">
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {!isLoading && products.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-gray-400">
                    Ничего не найдено
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {total > 0 && (
          <div className="mt-5 flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Показано {startItem}-{endItem} из {total}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              {pageNumbers.map((num) => (
                <button
                  key={num}
                  onClick={() => setPage(num)}
                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded text-sm font-medium transition ${page === num ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {num}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-gray-500 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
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
