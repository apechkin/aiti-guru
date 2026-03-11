import { useId, type ChangeEvent } from 'react'
import { FieldError } from '@/shared/ui/FieldError'

interface ModalFieldProps {
  label: string
  type?: string
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  error?: string
  placeholder?: string
  min?: string
  step?: string
}

export function ModalField({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  min,
  step,
}: ModalFieldProps) {
  const inputId = useId()

  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block text-base font-medium text-text-muted">{label}</label>
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        step={step}
        className={`w-full rounded-lg border px-3 py-2.5 text-sm transition outline-none focus:ring-2 focus:ring-indigo-500 ${
          error ? 'border-red-400' : 'border-gray-300 focus:border-indigo-500'
        }`}
      />
      <FieldError msg={error} />
    </div>
  )
}
