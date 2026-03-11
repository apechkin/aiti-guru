import { useState } from 'react'
import { X } from 'lucide-react'
import { FieldError } from '@/shared/ui/FieldError'

interface AddProductModalProps {
  onClose: () => void
  onSuccess: () => void
}

interface FormFields {
  title: string
  price: string
  brand: string
  sku: string
}

interface FormErrors {
  title?: string
  price?: string
  brand?: string
  sku?: string
}

export default function AddProductModal({ onClose, onSuccess }: AddProductModalProps) {
  const [fields, setFields] = useState<FormFields>({ title: '', price: '', brand: '', sku: '' })
  const [errors, setErrors] = useState<FormErrors>({})

  function validate(): boolean {
    const newErrors: FormErrors = {}
    if (!fields.title.trim()) newErrors.title = 'Обязательное поле'
    if (!fields.price.trim()) newErrors.price = 'Обязательное поле'
    else if (isNaN(Number(fields.price)) || Number(fields.price) <= 0)
      newErrors.price = 'Введите корректную цену'
    if (!fields.brand.trim()) newErrors.brand = 'Обязательное поле'
    if (!fields.sku.trim()) newErrors.sku = 'Обязательное поле'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (validate()) {
      onSuccess()
      onClose()
    }
  }

  function handleChange(field: keyof FormFields, value: string) {
    setFields((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="mx-4 w-[480px] max-w-full rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Добавить товар</h2>
          <button onClick={onClose} className="cursor-pointer text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Наименование</label>
            <input
              type="text"
              value={fields.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Введите наименование"
              className={`w-full rounded-lg border px-3 py-2.5 text-sm transition outline-none focus:ring-2 focus:ring-indigo-500 ${errors.title ? 'border-red-400' : 'border-gray-300 focus:border-indigo-500'}`}
            />
            <FieldError msg={errors.title} />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Цена</label>
            <input
              type="number"
              value={fields.price}
              onChange={(e) => handleChange('price', e.target.value)}
              placeholder="0"
              min="0"
              className={`w-full rounded-lg border px-3 py-2.5 text-sm transition outline-none focus:ring-2 focus:ring-indigo-500 ${errors.price ? 'border-red-400' : 'border-gray-300 focus:border-indigo-500'}`}
            />
            <FieldError msg={errors.price} />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Вендор</label>
            <input
              type="text"
              value={fields.brand}
              onChange={(e) => handleChange('brand', e.target.value)}
              placeholder="Введите вендора"
              className={`w-full rounded-lg border px-3 py-2.5 text-sm transition outline-none focus:ring-2 focus:ring-indigo-500 ${errors.brand ? 'border-red-400' : 'border-gray-300 focus:border-indigo-500'}`}
            />
            <FieldError msg={errors.brand} />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Артикул</label>
            <input
              type="text"
              value={fields.sku}
              onChange={(e) => handleChange('sku', e.target.value)}
              placeholder="Введите артикул"
              className={`w-full rounded-lg border px-3 py-2.5 text-sm transition outline-none focus:ring-2 focus:ring-indigo-500 ${errors.sku ? 'border-red-400' : 'border-gray-300 focus:border-indigo-500'}`}
            />
            <FieldError msg={errors.sku} />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 cursor-pointer rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
