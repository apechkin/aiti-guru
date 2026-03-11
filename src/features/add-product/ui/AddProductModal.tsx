import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import { ModalField } from './ModalField'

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

export function AddProductModal({ onClose, onSuccess }: AddProductModalProps) {
  const [fields, setFields] = useState<FormFields>({ title: '', price: '', brand: '', sku: '' })
  const [errors, setErrors] = useState<FormErrors>({})

  function validate(): boolean {
    const newErrors: FormErrors = {}
    if (!fields.title.trim()) newErrors.title = 'Обязательное поле'
    if (!fields.price.trim()) newErrors.price = 'Обязательное поле'
    else if (isNaN(Number(fields.price)) || Number(fields.price) <= 0)
      newErrors.price = 'Введите корректную цену'
    else if (!/^\d+(\.\d{1,2})?$/.test(fields.price))
      newErrors.price = 'Не более двух знаков после запятой'
    if (!fields.brand.trim()) newErrors.brand = 'Обязательное поле'
    if (!fields.sku.trim()) newErrors.sku = 'Обязательное поле'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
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
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-product-title"
        className="mx-4 w-[480px] max-w-full rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 id="add-product-title" className="text-lg font-semibold text-gray-900">Добавить товар</h2>
          <button aria-label="Закрыть" onClick={onClose} className="cursor-pointer text-gray-400 hover:text-gray-600">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <ModalField
            label="Наименование"
            value={fields.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Введите наименование"
            error={errors.title}
          />
          <ModalField
            label="Цена"
            type="number"
            value={fields.price}
            onChange={(e) => handleChange('price', e.target.value)}
            placeholder="0"
            min="0"
            step="0.01"
            error={errors.price}
          />
          <ModalField
            label="Вендор"
            value={fields.brand}
            onChange={(e) => handleChange('brand', e.target.value)}
            placeholder="Введите вендора"
            error={errors.brand}
          />
          <ModalField
            label="Артикул"
            value={fields.sku}
            onChange={(e) => handleChange('sku', e.target.value)}
            placeholder="Введите артикул"
            error={errors.sku}
          />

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
              className="flex-1 cursor-pointer rounded-lg bg-primary hover:bg-primary-hover px-4 py-2.5 text-sm font-medium text-white transition"
            >
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
